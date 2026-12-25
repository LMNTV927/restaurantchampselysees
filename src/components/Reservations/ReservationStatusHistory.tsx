import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export function ReservationStatusHistory({ id }: { id: string }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['reservation-status-history', id],
    queryFn: async () => {
      const { data, error } = await supabase.from('reservation_status_events')
        .select('origin, actor_name, new_status, created_at')
        .eq('reservation_id', id).order('created_at', { ascending: false }).order('id', { ascending: false }).limit(1).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  if (isLoading) return <p className="text-xs text-muted-foreground">Chargement de l'origine de l'annulation…</p>;
  if (error) return <p className="text-xs text-destructive">Historique indisponible</p>;
  if (!data || data.new_status !== 'cancelled') return <p className="text-xs text-muted-foreground">Ancienne annulation : origine non enregistrée</p>;
  const actor = data.origin === 'dashboard' ? (data.actor_name || "un membre de l'équipe")
    : data.origin === 'lien client' ? 'le client via son lien' : data.origin;
  const when = new Date(data.created_at).toLocaleString('fr-FR', { timeZone: 'Europe/Paris', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  return <p className="text-xs text-muted-foreground">Annulée par {actor} le {when}</p>;
}