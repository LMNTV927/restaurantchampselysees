export { isSaturdayGroup, isSaturdaySlotBlocked, isSaturdayChangeBlocked, SATURDAY_LIMIT_MESSAGE, RECOMMENDED_SATURDAY_SLOTS, saturdaySlotTone } from '../../supabase/functions/_shared/saturdayPacing';

export function bookingDateKey(date: Date | null): string {
  if (!date) return '';
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}