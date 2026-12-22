import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import { isSaturdayGroup, futureRestaurantSlots, saturdayAdvice, type PacingReservation } from '../_shared/saturdayPacing.ts';

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
});
const schema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(d => {
    const parsed = new Date(`${d}T12:00:00Z`);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === d;
  }),
  guests: z.number().int().min(1).max(500),
  token: z.string().uuid().optional(),
});

// Public booking advice: returns only two suggested times, never occupancy or client data.
Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Méthode non autorisée' }, 405);
  try {
    const parsed = schema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return json({ error: 'Demande invalide' }, 400);
    const { date, guests, token } = parsed.data;
    if (!isSaturdayGroup(date, guests)) return json({ recommended: [], busier: [] });
    const client = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    let excludedId: string | undefined;
    if (token) {
      const { data, error } = await client.from('reservations').select('id').eq('modification_token', token).maybeSingle();
      if (error) throw error;
      if (!data) return json({ error: 'Lien invalide' }, 404);
      excludedId = data.id;
    }
    const rows: PacingReservation[] = [];
    let cursor: string | undefined;
    for (;;) {
      let query = client.from('reservations').select('id, reservation_time, guests_count')
        .eq('reservation_date', date).eq('is_duplicate', false).neq('status', 'cancelled').order('id').limit(500);
      if (excludedId) query = query.neq('id', excludedId);
      if (cursor) query = query.gt('id', cursor);
      const { data, error } = await query;
      if (error) throw error;
      if (!data?.length) break;
      rows.push(...data);
      cursor = data[data.length - 1].id;
    }
    return json(saturdayAdvice(rows, futureRestaurantSlots(date)));
  } catch (error) {
    console.error('Saturday advice unavailable', error);
    return json({ error: 'Conseils momentanément indisponibles' }, 500);
  }
});