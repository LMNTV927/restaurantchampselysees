// Règles pures de l'historique des discussions de l'assistant (testées dans tests/assistantConversation.test.ts).

export type ChatMessage = { role: "user" | "assistant"; content: string };

/** Nombre de messages récents transmis au modèle à chaque question. */
export const CONTEXT_MESSAGES = 40;
const TITLE_MAX = 60;

/** Titre d'une discussion : la première question, sur une ligne, raccourcie. */
export function conversationTitle(question: string): string {
  const clean = question.replace(/\s+/g, " ").trim();
  if (!clean) return "Nouvelle discussion";
  return clean.length <= TITLE_MAX ? clean : `${clean.slice(0, TITLE_MAX - 1).trimEnd()}…`;
}

/** Les derniers messages de la discussion, en commençant toujours par une question. */
export function contextWindow<T extends ChatMessage>(messages: T[], size = CONTEXT_MESSAGES): T[] {
  const recent = messages.slice(-size);
  const firstUser = recent.findIndex((m) => m.role === "user");
  return firstUser === -1 ? [] : recent.slice(firstUser);
}
