const parisDay = (d: Date) =>
  new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/** Range les discussions (déjà triées de la plus récente à la plus ancienne) par période. */
export function groupConversations<T extends { updated_at: string }>(items: T[], now = new Date()) {
  const today = parisDay(now);
  const groups = [
    { label: "Aujourd'hui", items: [] as T[] },
    { label: "7 derniers jours", items: [] as T[] },
    { label: "Plus ancien", items: [] as T[] },
  ];
  for (const item of items) {
    const date = new Date(item.updated_at);
    if (parisDay(date) === today) groups[0].items.push(item);
    else if (now.getTime() - date.getTime() < WEEK_MS) groups[1].items.push(item);
    else groups[2].items.push(item);
  }
  return groups.filter((g) => g.items.length > 0);
}
