export const SATURDAY_GROUP_MIN = 6;
export const SATURDAY_LIMIT_MESSAGE = "Le samedi, dernier créneau de restauration à 22h pour les groupes de 10 personnes et plus, et à 22h30 pour les groupes de 6 à 9 personnes. Choisissez une heure plus tôt ou un créneau Club.";
export const RESTAURANT_SLOTS = ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30'];
export const RECOMMENDED_SATURDAY_SLOTS = RESTAURANT_SLOTS.filter(time => time <= '20:00');

export function saturdaySlotTone(time: string): 'recommendation' | 'arrival-yellow' | 'arrival-orange' | undefined {
  if (RESTAURANT_SLOTS.includes(time) && time <= '20:30') return 'recommendation';
  if (['21:00', '21:30'].includes(time)) return 'arrival-yellow';
  if (['22:00', '22:30'].includes(time)) return 'arrival-orange';
  return undefined;
}

export function isSaturdayGroup(date: string, guests: number): boolean {
  return guests >= SATURDAY_GROUP_MIN && new Date(`${date}T12:00:00Z`).getUTCDay() === 6;
}

export function isSaturdaySlotBlocked(date: string, time: string, guests: number): boolean {
  return isSaturdayGroup(date, guests) && (
    ['23:00', '23:30', '00:00'].includes(time.slice(0, 5)) ||
    (guests >= 10 && time.slice(0, 5) === '22:30')
  );
}

export type BookingSelection = { reservation_date: string; reservation_time: string; guests_count: number };
export function isSaturdayChangeBlocked(original: BookingSelection, next: BookingSelection): boolean {
  const changed = original.reservation_date !== next.reservation_date ||
    original.reservation_time.slice(0, 5) !== next.reservation_time.slice(0, 5) ||
    original.guests_count !== next.guests_count;
  return changed && isSaturdaySlotBlocked(next.reservation_date, next.reservation_time, next.guests_count);
}

export type PacingReservation = { reservation_time: string; guests_count: number; status?: string; is_duplicate?: boolean };
const minutes = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return (h < 17 ? h + 24 : h) * 60 + m;
};

/** Only a ranking, never a capacity check. Neighbouring arrivals count at half weight. */
function rankSaturdaySlots(rows: PacingReservation[], candidates: string[]) {
  const active = rows.filter(r => r.status !== 'cancelled' && !r.is_duplicate);
  return candidates.map(time => ({
    time,
    score: active.reduce((score, r) => {
      const distance = Math.abs(minutes(time) - minutes(r.reservation_time));
      const weight = distance === 0 ? 1 : distance <= 30 ? 0.5 : 0;
      return score + weight * (r.guests_count + (r.guests_count >= SATURDAY_GROUP_MIN ? 6 : 0));
    }, 0),
  })).sort((a, b) => a.score - b.score || minutes(a.time) - minutes(b.time));
}

export function recommendSaturdaySlots(rows: PacingReservation[], candidates = RESTAURANT_SLOTS): string[] {
  return rankSaturdaySlots(rows, candidates.filter(time => RECOMMENDED_SATURDAY_SLOTS.includes(time))).slice(0, 2).map(r => r.time);
}

export function saturdayAdvice(rows: PacingReservation[], candidates = RESTAURANT_SLOTS) {
  const ranked = rankSaturdaySlots(rows, candidates);
  return {
    recommended: recommendSaturdaySlots(rows, candidates),
    busier: ranked.filter(r => r.score > (ranked[0]?.score ?? 0)).map(r => r.time),
  };
}

/** Date is the service date: after-midnight Club slots belong to that evening. */
export function futureRestaurantSlots(date: string, now = new Date()): string[] {
  const parts = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now);
  const part = (name: string) => parts.find(p => p.type === name)?.value ?? '';
  const today = `${part('year')}-${part('month')}-${part('day')}`;
  if (date < today) return [];
  if (date > today) return RESTAURANT_SLOTS;
  const currentMinutes = Number(part('hour')) * 60 + Number(part('minute'));
  return RESTAURANT_SLOTS.filter(t => minutes(t) > currentMinutes);
}