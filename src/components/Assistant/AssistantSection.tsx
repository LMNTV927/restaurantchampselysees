import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Bot, Copy, History, RefreshCw, Send, Sparkles, Square, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { supabase } from "@/integrations/supabase/client";
import { ConversationList, type Conversation } from "./ConversationList";

type Message = { id: string; role: "user" | "assistant"; content: string };
type Live = { question: string | null; answer: string; status: string };

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-assistant`;
const CONVERSATIONS_KEY = ["assistant-conversations"];
const messagesKey = (id: string) => ["assistant-messages", id];

const SUGGESTIONS = [
  "👥 Combien de personnes sont réellement venues samedi dernier ?",
  "📢 Quel canal nous apporte le plus de clients qui viennent vraiment ?",
  "🚫 Quel est notre taux d'absence le samedi, et sur quels créneaux ?",
  "📈 Compare ce mois-ci au mois précédent",
];

async function fetchConversations(): Promise<Conversation[]> {
  const { data, error } = await supabase
    .from("assistant_conversations")
    .select("id, title, updated_at")
    .order("updated_at", { ascending: false })
    .order("id", { ascending: true })
    .limit(300);
  if (error) throw error;
  return data;
}

async function fetchMessages(conversationId: string): Promise<Message[]> {
  const { data, error } = await supabase
    .from("assistant_messages")
    .select("id, role, content")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true })
    .order("id", { ascending: true })
    .limit(1000);
  if (error) throw error;
  return data as Message[];
}

const withoutTrailingAnswers = (list: Message[]) => {
  const out = [...list];
  while (out.length && out[out.length - 1].role === "assistant") out.pop();
  return out;
};

function AssistantBubble({ content }: { content: string }) {
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none prose-p:my-2 prose-li:my-0.5 prose-headings:mb-2 prose-headings:mt-4 prose-table:my-2 prose-th:px-2 prose-td:px-2">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{ table: (props) => <div className="overflow-x-auto"><table {...props} /></div> }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export function AssistantSection() {
  const queryClient = useQueryClient();
  const [params, setParams] = useSearchParams();
  const activeId = params.get("discussion");
  const [input, setInput] = useState("");
  const [live, setLive] = useState<Live | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const isLoading = live !== null;

  const conversationsQuery = useQuery({ queryKey: CONVERSATIONS_KEY, queryFn: fetchConversations });
  const messagesQuery = useQuery({
    queryKey: messagesKey(activeId ?? "none"),
    queryFn: () => fetchMessages(activeId!),
    enabled: !!activeId,
    staleTime: Infinity,
  });
  const conversations = conversationsQuery.data ?? [];
  const messages = activeId ? messagesQuery.data ?? [] : [];
  const messagesLoading = !!activeId && messagesQuery.isLoading;

  const selectConversation = useCallback((id: string | null) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (id) next.set("discussion", id);
      else next.delete("discussion");
      return next;
    });
    setHistoryOpen(false);
  }, [setParams]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length, live?.answer, live?.status, live?.question]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [input]);

  const sendMessage = async (text: string, regenerate = false) => {
    const question = text.trim();
    if (isLoading || messagesLoading || (!regenerate && !question)) return;
    if (regenerate && !activeId) return;

    let conversationId = activeId;
    let answer = "";
    const controller = new AbortController();
    abortRef.current = controller;
    setInput("");
    setLive({ question: regenerate ? null : question, answer: "", status: "" });
    if (regenerate && conversationId) {
      queryClient.setQueryData<Message[]>(messagesKey(conversationId), (old = []) => withoutTrailingAnswers(old));
    }

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${session?.access_token ?? ""}`,
        },
        body: JSON.stringify({
          ...(conversationId ? { conversation_id: conversationId } : {}),
          ...(regenerate ? { regenerate: true } : { message: question }),
        }),
      });
      if (!resp.ok) {
        const errorData = await resp.json().catch(() => ({}));
        throw new Error(errorData.error || `Erreur ${resp.status}`);
      }
      if (!resp.body) throw new Error("Pas de réponse");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let failure = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let newline: number;
        while ((newline = buffer.indexOf("\n")) !== -1) {
          const line = buffer.slice(0, newline).replace(/\r$/, "");
          buffer = buffer.slice(newline + 1);
          if (!line.startsWith("data: ")) continue;
          const payload = line.slice(6).trim();
          if (payload === "[DONE]") continue;
          let event: { type?: string; id?: string; label?: string; delta?: string; message?: string };
          try { event = JSON.parse(payload); } catch { continue; }
          if (event.type === "conversation" && event.id && !conversationId) {
            conversationId = event.id;
            queryClient.setQueryData<Message[]>(messagesKey(conversationId), []);
            selectConversation(conversationId);
            queryClient.invalidateQueries({ queryKey: CONVERSATIONS_KEY });
          } else if (event.type === "status") {
            const label = event.label || "";
            setLive((l) => (l ? { ...l, status: label } : l));
          } else if (event.type === "text" && event.delta) {
            answer += event.delta;
            const soFar = answer;
            setLive((l) => (l ? { ...l, answer: soFar, status: event.delta!.trim() ? "" : l.status } : l));
          } else if (event.type === "error") {
            failure = event.message || "Une erreur est survenue.";
          }
        }
      }
      if (failure) throw new Error(failure);
    } catch (e) {
      // « Arrêter » : on garde simplement ce qui est déjà affiché.
      if (!(e instanceof DOMException && e.name === "AbortError")) {
        console.error("AI error:", e);
        toast.error(e instanceof Error ? e.message : "Erreur de connexion à l'assistant");
      }
    } finally {
      abortRef.current = null;
      if (conversationId) {
        const added: Message[] = [];
        if (!regenerate) added.push({ id: crypto.randomUUID(), role: "user", content: question });
        if (answer.trim()) added.push({ id: crypto.randomUUID(), role: "assistant", content: answer.trim() });
        queryClient.setQueryData<Message[]>(messagesKey(conversationId), (old = []) => [...old, ...added]);
        queryClient.invalidateQueries({ queryKey: CONVERSATIONS_KEY });
      } else if (!regenerate) {
        setInput(question);
      }
      setLive(null);
    }
  };

  const renameConversation = async (id: string, title: string) => {
    const { error } = await supabase.from("assistant_conversations").update({ title }).eq("id", id);
    if (error) toast.error("Impossible de renommer la discussion.");
    queryClient.invalidateQueries({ queryKey: CONVERSATIONS_KEY });
  };

  const deleteConversation = async (id: string) => {
    const { error } = await supabase.from("assistant_conversations").delete().eq("id", id);
    if (error) {
      toast.error("Impossible de supprimer la discussion.");
      return;
    }
    if (id === activeId) selectConversation(null);
    queryClient.removeQueries({ queryKey: messagesKey(id) });
    queryClient.invalidateQueries({ queryKey: CONVERSATIONS_KEY });
  };

  const copyAnswer = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      toast.success("Réponse copiée");
    } catch {
      toast.error("Copie impossible sur cet appareil.");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const list = (
    <ConversationList
      conversations={conversations}
      activeId={activeId}
      disabled={isLoading}
      isLoading={conversationsQuery.isLoading}
      onSelect={selectConversation}
      onRename={renameConversation}
      onDelete={deleteConversation}
    />
  );
  const activeTitle = conversations.find((c) => c.id === activeId)?.title;
  const lastMessage = messages[messages.length - 1];
  const isEmpty = !activeId && !live;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex h-[calc(100vh-180px)] gap-4 sm:h-[calc(100vh-200px)]"
    >
      <aside className="hidden w-64 flex-shrink-0 rounded-xl border border-border/50 bg-card/30 p-3 md:block">{list}</aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-gold">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-lg font-semibold text-foreground">{activeTitle || "Assistant IA"}</h2>
              <p className="text-xs text-muted-foreground">Connecté à vos réservations en temps réel</p>
            </div>
          </div>
          <Sheet open={historyOpen} onOpenChange={setHistoryOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="flex-shrink-0 md:hidden">
                <History className="mr-1 h-4 w-4" />
                Discussions
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex w-[85%] flex-col sm:max-w-sm">
              <SheetHeader><SheetTitle>Vos discussions</SheetTitle></SheetHeader>
              <div className="mt-4 min-h-0 flex-1">{list}</div>
            </SheetContent>
          </Sheet>
        </div>

        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto rounded-xl border border-border/50 bg-card/30 p-3 backdrop-blur-sm sm:p-4">
          {isEmpty ? (
            <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-gradient-gold/10">
                <Bot className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="mb-1 text-base font-semibold text-foreground">Bonjour ! 👋</h3>
                <p className="max-w-md text-sm text-muted-foreground">
                  Posez-moi vos questions sur l'activité du Prince Palace : je cherche dans vos réservations et je vous réponds en détail.
                </p>
              </div>
              <div className="grid w-full max-w-lg grid-cols-1 gap-2 sm:grid-cols-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="rounded-lg border border-border/50 bg-card/50 px-3 py-2.5 text-left text-xs text-muted-foreground transition-all hover:border-primary/30 hover:bg-accent/20 hover:text-foreground sm:text-sm"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messagesLoading && <p className="text-sm text-muted-foreground">Chargement de la discussion…</p>}
              {messagesQuery.isError && <p className="text-sm text-destructive">Impossible de charger cette discussion.</p>}
              {messages.map((msg, i) => (
                <MessageRow key={msg.id} role={msg.role} content={msg.content}>
                  {msg.role === "assistant" && (
                    <div className="mt-2 flex gap-1">
                      <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-muted-foreground" onClick={() => copyAnswer(msg.content)}>
                        <Copy className="mr-1 h-3.5 w-3.5" /> Copier
                      </Button>
                      {i === messages.length - 1 && !isLoading && (
                        <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-muted-foreground" onClick={() => sendMessage("", true)}>
                          <RefreshCw className="mr-1 h-3.5 w-3.5" /> Régénérer
                        </Button>
                      )}
                    </div>
                  )}
                </MessageRow>
              ))}
              {!isLoading && lastMessage?.role === "user" && (
                <div className="flex justify-start pl-10">
                  <Button variant="outline" size="sm" onClick={() => sendMessage("", true)}>
                    <RefreshCw className="mr-1 h-3.5 w-3.5" /> Relancer la réponse
                  </Button>
                </div>
              )}
              {live?.question && <MessageRow role="user" content={live.question} />}
              {live?.answer && <MessageRow role="assistant" content={live.answer} />}
              {live && (live.status || !live.answer) && (
                <div className="flex gap-3">
                  <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-gold">
                    <Bot className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-border/50 bg-card px-4 py-3" role="status">
                    {live.status && <span className="text-xs text-muted-foreground">{live.status}</span>}
                    <div className="flex gap-1">
                      {[0, 150, 300].map((delay) => (
                        <span key={delay} className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/50" style={{ animationDelay: `${delay}ms` }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="mt-3 flex items-end gap-2">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Posez votre question…"
            aria-label="Votre message"
            className="max-h-[200px] min-h-[44px] resize-none rounded-xl border-border/50 bg-card/50 backdrop-blur-sm"
            rows={1}
          />
          {isLoading ? (
            <Button onClick={() => abortRef.current?.abort()} variant="outline" className="h-[44px] flex-shrink-0 rounded-xl">
              <Square className="mr-1 h-3.5 w-3.5 fill-current" /> Arrêter
            </Button>
          ) : (
            <Button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || messagesLoading}
              className="h-[44px] w-[44px] flex-shrink-0 rounded-xl bg-gradient-gold hover:opacity-90"
              size="icon"
              aria-label="Envoyer"
            >
              <Send className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function MessageRow({ role, content, children }: { role: "user" | "assistant"; content: string; children?: React.ReactNode }) {
  return (
    <div className={`flex gap-3 ${role === "user" ? "justify-end" : "justify-start"}`} data-testid={`message-${role}`}>
      {role === "assistant" && (
        <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-gold">
          <Bot className="h-4 w-4 text-primary-foreground" />
        </div>
      )}
      <div className={role === "user" ? "max-w-[85%] sm:max-w-[75%]" : "min-w-0 max-w-[92%] sm:max-w-[88%]"}>
        <div className={`rounded-xl px-4 py-3 text-sm ${role === "user" ? "bg-primary text-primary-foreground" : "border border-border/50 bg-card"}`}>
          {role === "assistant" ? <AssistantBubble content={content} /> : <p className="whitespace-pre-wrap">{content}</p>}
        </div>
        {children}
      </div>
      {role === "user" && (
        <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-secondary">
          <User className="h-4 w-4 text-secondary-foreground" />
        </div>
      )}
    </div>
  );
}
