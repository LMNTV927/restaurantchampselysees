export { isSaturdayGroup, isSaturdaySlotBlocked, isSaturdayChangeBlocked, SATURDAY_LIMIT_MESSAGE, RECOMMENDED_SATURDAY_SLOTS, saturdaySlotTone } from '../../supabase/functions/_shared/saturdayPacing';
import { isSaturdayGroup } from '../../supabase/functions/_shared/saturdayPacing';

export function saturdayEarlierAlternative(date: string, guests: number, time: string): string | undefined {
  if (!isSaturdayGroup(date, guests)) return undefined;
  return ({ '21:30': '21:00', '22:00': '21:30', '22:30': '22:00' } as Record<string, string>)[time];
}

export function bookingDateKey(date: Date | null): string {
  if (!date) return '';
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}