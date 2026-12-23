export { isSaturdayGroup, isSaturdaySlotBlocked, isSaturdayChangeBlocked, SATURDAY_LIMIT_MESSAGE, RECOMMENDED_SATURDAY_SLOTS, saturdaySlotTone } from '../../supabase/functions/_shared/saturdayPacing';
import { isSaturdayGroup } from '../../supabase/functions/_shared/saturdayPacing';

export function saturdayEarlierAlternative(date: string, guests: number, time: string): string | undefined {
  if (!isSaturdayGroup(date, guests)) return undefined;
  return ({ '22:00': '21:30', '22:30': '22:00' } as Record<string, string>)[time];
}

export function bookingDateKey(date: Date | null): string {
  if (!date) return '';
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

/** Libellé long en français d'une date AAAA-MM-JJ, identique sur tous les fuseaux. */
export function bookingDateLabel(dateKey: string): string {
  return new Date(`${dateKey}T12:00:00Z`).toLocaleDateString('fr-FR', {
    timeZone: 'UTC', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
}
