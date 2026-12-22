import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { bookingDateKey, isSaturdayGroup } from '@/lib/saturdayPacing';

export function useSaturdayAdvice(date: Date | null, guests: number, token?: string) {
  const dateKey = bookingDateKey(date);
  return useQuery({
    queryKey: ['saturday-advice', dateKey, guests, token],
    enabled: !!date && isSaturdayGroup(dateKey, guests),
    staleTime: 0,
    refetchOnMount: 'always',
    refetchInterval: 30_000,
    retry: 1,
    queryFn: async (): Promise<{ recommended: string[]; busier: string[] }> => {
      const { data, error } = await supabase.functions.invoke('saturday-group-slots', { body: { date: dateKey, guests, ...(token ? { token } : {}) } });
      if (error || data?.error || !Array.isArray(data?.recommended) || !Array.isArray(data?.busier)) throw new Error('Conseils indisponibles');
      return data;
    },
  });
}