import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.25.76";
import { GatewayError, streamMessage } from "npm:@lovable.dev/ai-gateway@0.3.8";
import type {} from "../_shared/ai-gateway/models.d.ts";
import { fetchAll } from "../_shared/fetchAll.ts";
import { adminClient, isStaff, unauthorized } from "../_shared/guard.ts";
import {
  type AssistantRow, GROUP_KEYS, WEEKDAYS, addDays, channelPerformance, customerHistory,
  lastWeekday, listReservations, parisDateKey, reservationStats, toAssistantRow, weekdayOf,
} from "../_shared/assistantStats.ts";

const MODEL = "anthropic/claude-sonnet-5-5";
const MAX_TURNS = 8;

const BodySchema = z.object({
  messages: z.array(z.object({
    role: z.enum(["user", "assistant"]),
    content: z.string().min(1).max(12000),
  })).min(1).max(60),
});

const dateKey = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const timeKey = z.string().regex(/^\d{2}:\d{2}$/);
const FilterSchema = z.object({
  date_from: dateKey,
  date_to: dateKey,
  date_basis: z.enum(["visite", "prise"]).optional(),
  weekdays: z.array(z.enum(WEEKDAYS)).optional(),
  time_from: timeKey.optional(),
  time_to: timeKey.optional(),
  statuses: z.array(z.enum(["Présent", "Absent", "Confirmée", "Annulée"])).optional(),
  origin: z.string().max(80).optional(),
  guests_min: z.number().int().min(1).optional(),
  guests_max: z.number().int().min(1).optional(),
});
const StatsSchema = FilterSchema.extend({ group_by: z.array(z.enum(GROUP_KEYS)).max(2).optional() });
const ListSchema = FilterSchema.extend({ limit: z.number().int().min(1).max(60).optional() });
const ChannelSchema = z.object({ date_from: dateKey, date_to: dateKey });
const CustomerSchema = z.object({
  search: z.string().max(80).optional(),
  date_from: dateKey.optional(),
  date_to: dateKey.optional(),
  sort: z.enum(["venues", "absences", "reservations"]).optional(),
  limit: z.number().int().min(1).max(40).optional(),
});

const filterProps = {
  date_from: { type: "string", description: "Début de période, AAAA-MM-JJ (inclus)." },
  date_to: { type: "string", description: "Fin de période, AAAA-MM-JJ (inclus). Même jour que date_from pour une seule soirée." },
  date_basis: { type: "string", enum: ["visite", "prise"], description: "« visite » (défaut) : date de venue. « prise » : date à laquelle la réservation a été enregistrée." },
  weekdays: { type: "array", items: { type: "string", enum: [...WEEKDAYS] }, description: "Limiter à certains jours de la semaine (jour de venue)." },
  time_from: { type: "string", description: "Heure minimale HH:MM. Le service va de 17:00 à 05:00 ; 00:30 vient après 23:30." },
  time_to: { type: "string", description: "Heure maximale HH:MM (incluse)." },
  statuses: { type: "array", items: { type: "string", enum: ["Présent", "Absent", "Confirmée", "Annulée"] } },
  origin: { type: "string", description: "Texte contenu dans l'origine ou le lien de suivi, par exemple « google », « opentable », « instagram »." },
  guests_min: { type: "integer" },
  guests_max: { type: "integer" },
};

const TOOLS = [
  {
    name: "reservation_stats",
    description: "Chiffres exacts des réservations sur une période : réservations, personnes, Présent, Absent, annulées, non pointées, taux de présence et d'absence. Regroupement possible sur un ou deux axes. À utiliser pour toute question chiffrée (venues réelles, comparaison de périodes, jours, heures, canaux, tailles de groupe). Les doublons sont déjà exclus.",
    input_schema: {
      type: "object",
      properties: {
        ...filterProps,
        group_by: { type: "array", maxItems: 2, items: { type: "string", enum: [...GROUP_KEYS] }, description: "Axes de regroupement. « origine » = canal réel (campagne Google Ads Search/P-max, OpenTable, TheFork, Manuel, IA, lien de suivi…)." },
      },
      required: ["date_from", "date_to"],
    },
  },
  {
    name: "channel_performance",
    description: "Performance d'acquisition sur une période : pour chaque lien de suivi, clics, réservations prises, taux de conversion et personnes réellement venues ; puis le même bilan par origine réelle. Basé sur la date de prise de réservation, comme les clics.",
    input_schema: { type: "object", properties: { date_from: filterProps.date_from, date_to: filterProps.date_to }, required: ["date_from", "date_to"] },
  },
  {
    name: "list_reservations",
    description: "Liste détaillée des réservations (nom, téléphone, heure, personnes, statut, origine, commentaire), 60 lignes au plus. À utiliser seulement quand le détail nominatif est utile.",
    input_schema: { type: "object", properties: { ...filterProps, limit: { type: "integer", description: "30 par défaut, 60 au plus." } }, required: ["date_from", "date_to"] },
  },
  {
    name: "customer_history",
    description: "Clients regroupés par numéro de téléphone : nombre de réservations, venues, absences, annulations, première et dernière date. Recherche par nom ou téléphone, ou classement des habitués / des absents répétés.",
    input_schema: {
      type: "object",
      properties: {
        search: { type: "string", description: "Nom ou numéro de téléphone (facultatif)." },
        date_from: { type: "string" },
        date_to: { type: "string" },
        sort: { type: "string", enum: ["venues", "absences", "reservations"] },
        limit: { type: "integer" },
      },
    },
  },
] as const;

const fr = (d: string) => `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}`;
const range = (a: string, b: string) => (a === b ? `du ${weekdayOf(a)} ${fr(a)}` : `du ${fr(a)} au ${fr(b)}`);

// deno-lint-ignore no-explicit-any
function statusLabel(name: string, input: any): string {
  const hasRange = typeof input?.date_from === "string" && typeof input?.date_to === "string";
  switch (name) {
    case "reservation_stats": return hasRange ? `Analyse des réservations ${range(input.date_from, input.date_to)}…` : "Analyse des réservations…";
    case "channel_performance": return hasRange ? `Analyse des canaux ${range(input.date_from, input.date_to)}…` : "Analyse des canaux…";
    case "list_reservations": return hasRange ? `Lecture des réservations ${range(input.date_from, input.date_to)}…` : "Lecture des réservations…";
    case "customer_history": return "Recherche dans les clients…";
    default: return "Recherche dans vos données…";
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (body: unknown, status: number) =>
    new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

  if (!(await isStaff(req))) return unauthorized(corsHeaders);
  const parsed = BodySchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return json({ error: "Message invalide." }, 400);

  const supabase = adminClient();
  const today = parisDateKey(new Date());

  // Chargées une seule fois par question, à la première recherche. Les allergies ne sont jamais lues.
  let rowsPromise: Promise<AssistantRow[]> | null = null;
  const loadRows = () => rowsPromise ??= (async () => {
    const { data, error } = await fetchAll((from, to) => supabase
      .from("reservations")
      .select("id, customer_name, customer_phone, reservation_date, reservation_time, guests_count, notes, status, created_at, source, utm_campaign, channels(name)")
      .eq("is_duplicate", false)
      .order("reservation_date", { ascending: true }).order("id", { ascending: true })
      .range(from, to));
    if (error) throw new Error(`Lecture des réservations impossible : ${error.message}`);
    return data.map(toAssistantRow);
  })();

  const loadClicks = async (from: string, to: string): Promise<Record<string, number>> => {
    const { data, error } = await fetchAll((a, b) => supabase
      .from("channel_stats").select("id, clicks, channels(name)")
      .gte("date", from).lte("date", to).order("id", { ascending: true }).range(a, b));
    if (error) throw new Error(`Lecture des clics impossible : ${error.message}`);
    const clicks: Record<string, number> = {};
    // deno-lint-ignore no-explicit-any
    for (const s of data as any[]) {
      const name = s.channels?.name;
      if (name) clicks[name] = (clicks[name] || 0) + (s.clicks || 0);
    }
    return clicks;
  };

  const runTool = async (name: string, input: unknown): Promise<unknown> => {
    try {
      if (name === "reservation_stats") {
        const { group_by, ...f } = StatsSchema.parse(input);
        return reservationStats(await loadRows(), f, group_by ?? [], today);
      }
      if (name === "channel_performance") {
        const f = ChannelSchema.parse(input);
        return channelPerformance(await loadRows(), await loadClicks(f.date_from, f.date_to), f.date_from, f.date_to, today);
      }
      if (name === "list_reservations") {
        const { limit, ...f } = ListSchema.parse(input);
        return listReservations(await loadRows(), f, limit);
      }
      if (name === "customer_history") return customerHistory(await loadRows(), CustomerSchema.parse(input));
      return { erreur: `Outil inconnu : ${name}` };
    } catch (e) {
      console.error("assistant tool error:", name, e);
      return { erreur: e instanceof z.ZodError ? `Paramètres invalides : ${e.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}` : (e instanceof Error ? e.message : "Erreur inconnue") };
    }
  };

  const { data: channels } = await supabase.from("channels").select("name, slug, is_active").order("name");
  const system = `Tu es l'analyste du Prince Palace (restaurant et club, 76 avenue des Champs-Élysées, Paris). Tu réponds au gérant et à son équipe pour les aider à comprendre ce qui s'est réellement passé et à améliorer leur conversion.

Repères de date (heure de Paris) :
- Aujourd'hui : ${weekdayOf(today)} ${today}. Hier : ${addDays(today, -1)}.
- Dernier samedi passé : ${lastWeekday(today, "samedi")}. Dernier vendredi passé : ${lastWeekday(today, "vendredi")}.
- La date d'une réservation est son jour de service : une arrivée à 01:00 dans la nuit de samedi à dimanche est rangée au samedi. Le service va de 17:00 à 05:00.

Données :
- Tu n'as aucun chiffre en mémoire. Pour toute question sur l'activité, utilise les outils avant de répondre, et lance plusieurs recherches si la question demande une comparaison. Ne donne jamais un chiffre que tu n'as pas obtenu d'un outil.
- Statuts : « Présent » = le client est venu ; « Absent » = il n'est pas venu ; « Annulée » ; « Confirmée » = réservation dont la présence n'a pas encore été pointée (normale pour une date future ; pour une date passée, signale-la comme non pointée, sans la compter comme venue).
- « Personnes réellement venues » = personnes des réservations « Présent ».
- Le taux de présence est calculé sur les réservations pointées (Présent + Absent).
- Liens de suivi existants : ${(channels || []).map((c) => `${c.name}${c.is_active ? "" : " (inactif)"}`).join(", ") || "aucun"}. L'« origine » d'une réservation distingue en plus Google Ads Search et P-max, OpenTable, TheFork, IA (assistant téléphonique) et Manuel.
- L'historique commence en janvier 2026. Tu es en lecture seule : tu ne peux ni créer ni modifier de réservation.

Style :
- Français, bref, droit au but, sans introduction ni conclusion. Commence par le chiffre ou la réponse demandée.
- 3 à 5 points au maximum, sauf demande explicite de détail. Un petit tableau markdown est bienvenu pour comparer.
- Utilise toujours « Présent » et « Absent », jamais les termes anglais. Pourcentages arrondis à l'entier.
- Indique la période analysée. Si une donnée manque ou n'est pas pointée, dis-le simplement.
- Une ou deux pistes d'amélioration concrètes au maximum, seulement si elles découlent des chiffres.`;

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: Record<string, unknown>) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
      // deno-lint-ignore no-explicit-any
      const convo: any[] = parsed.data.messages.map((m) => ({ role: m.role, content: m.content }));
      try {
        for (let turn = 0; turn < MAX_TURNS; turn++) {
          const stream = await streamMessage({
            model: MODEL,
            max_tokens: 16000,
            system,
            messages: convo,
            tools: TOOLS as never,
            // Au dernier tour, le modèle doit conclure avec ce qu'il a déjà obtenu.
            ...(turn === MAX_TURNS - 1 ? { tool_choice: { type: "none" } } : {}),
          });
          // deno-lint-ignore no-explicit-any
          const blocks: any[] = [];
          let stopReason = "";
          for await (const event of stream) {
            // deno-lint-ignore no-explicit-any
            const e = event as any;
            if (e.type === "content_block_start") {
              const b = e.content_block;
              if (b?.type === "tool_use") blocks[e.index] = { type: "tool_use", id: b.id, name: b.name, json: "" };
              else if (b?.type === "text") blocks[e.index] = { type: "text", text: b.text || "" };
            } else if (e.type === "content_block_delta") {
              const block = blocks[e.index];
              if (e.delta?.type === "text_delta" && block?.type === "text") {
                block.text += e.delta.text;
                send({ type: "text", delta: e.delta.text });
              } else if (e.delta?.type === "input_json_delta" && block?.type === "tool_use") {
                block.json += e.delta.partial_json;
              }
            } else if (e.type === "message_delta") {
              stopReason = e.delta?.stop_reason || stopReason;
            }
          }
          const content = blocks.filter(Boolean).filter((b) => b.type !== "text" || b.text).map((b) => {
            if (b.type !== "tool_use") return b;
            let input: unknown = {};
            try { input = b.json ? JSON.parse(b.json) : {}; } catch { input = {}; }
            return { type: "tool_use", id: b.id, name: b.name, input };
          });
          const calls = content.filter((b) => b.type === "tool_use");
          if (stopReason !== "tool_use" || calls.length === 0) {
            if (stopReason === "refusal") send({ type: "error", message: "L'assistant n'a pas pu répondre à cette demande." });
            break;
          }
          convo.push({ role: "assistant", content });
          const results = [];
          for (const call of calls) {
            send({ type: "status", label: statusLabel(call.name, call.input) });
            const result = await runTool(call.name, call.input);
            results.push({ type: "tool_result", tool_use_id: call.id, content: JSON.stringify(result) });
          }
          convo.push({ role: "user", content: results });
          send({ type: "text", delta: blocks.some((b) => b?.type === "text" && b.text) ? "\n\n" : "" });
        }
      } catch (e) {
        if (e instanceof GatewayError) {
          console.error("ai-assistant gateway error:", JSON.stringify(e.toJSON()));
          const message = e.httpStatus === 402 ? "Crédits IA épuisés. Ajoutez des crédits pour continuer à utiliser l'assistant."
            : e.httpStatus === 429 ? "Trop de demandes en même temps, réessayez dans quelques instants."
            : "Le service IA n'a pas pu répondre. Votre question est conservée, vous pouvez la renvoyer.";
          send({ type: "error", message });
        } else {
          console.error("ai-assistant error:", e);
          send({ type: "error", message: "Une erreur est survenue pendant l'analyse." });
        }
      } finally {
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      }
    },
  });

  return new Response(body, { headers: { ...corsHeaders, "Content-Type": "text/event-stream", "Cache-Control": "no-cache" } });
});
