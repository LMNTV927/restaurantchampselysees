import { motion } from 'framer-motion';
import { BookingData } from '../BookingForm';
import { getDayType, getSlotCategory, isRestaurantSlotBlocked, isNewYearsEve2026 } from '@/lib/bookingRules';
import { bookingDateKey, isSaturdayGroup, isSaturdaySlotBlocked } from '@/lib/saturdayPacing';
import { useSaturdayAdvice } from '@/hooks/useSaturdayAdvice';

interface TimeStepProps {
  data: BookingData;
  onUpdate: (updates: Partial<BookingData>) => void;
  modificationToken?: string;
}

const allSlots = [
  '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
  '20:00', '20:30', '21:00', '21:30', '22:00', '22:30',
  '23:00', '23:30', '00:00', '00:30', '01:00', '01:30',
  '02:00', '02:30', '03:00', '03:30', '04:00', '04:30', '05:00'
];

export function TimeStep({ data, onUpdate, modificationToken }: TimeStepProps) {
  const dateKey = bookingDateKey(data.date);
  const saturdayGroup = isSaturdayGroup(dateKey, data.guestsCount);
  const advice = useSaturdayAdvice(data.date, data.guestsCount, modificationToken);
  const recommended = advice.isError ? [] : (advice.data?.recommended ?? []);
  const busier = advice.isError ? [] : (advice.data?.busier ?? []);
  const handleTimeSelect = (time: string, blocked: boolean) => {
    if (blocked) return;
    onUpdate({ time });
  };

  const dayType = getDayType(data.date);
  const restaurantSlots = allSlots.filter(t => getSlotCategory(t, dayType) === 'restaurant' && !isSaturdaySlotBlocked(dateKey, t, data.guestsCount));
  const clubSlots = allSlots.filter(t => getSlotCategory(t, dayType) === 'club');

  const isChampionsLeagueFinal =
    data.date !== null &&
    data.date.getFullYear() === 2026 &&
    data.date.getMonth() === 4 && // mai (0-indexé)
    data.date.getDate() === 30;

  return (
    <div className="text-center">
      <h4 className="text-xl font-playfair font-semibold text-foreground mb-2">
        Sélectionnez l'heure
      </h4>
      <p className="text-muted-foreground mb-6">
        Choisissez votre créneau horaire préféré
      </p>
      {saturdayGroup && recommended.length > 0 && (
        <div className="mb-5 rounded-lg border border-recommendation/25 bg-recommendation/5 p-3">
          <p className="text-sm text-foreground mb-3">Pour une arrivée plus sereine, privilégiez ces horaires.</p>
          <div className="flex flex-wrap justify-center gap-2">
            {recommended.map(time => (
              <button key={time} type="button" aria-label={`${time} — Conseillé`}
                onClick={() => onUpdate({ time })}
                aria-pressed={data.time === time}
                className={`rounded-lg border px-4 py-2 text-sm ${data.time === time ? 'border-primary bg-primary/10 text-foreground' : 'border-recommendation/30 bg-recommendation/10 text-foreground'}`}>
                {time} <span className="ml-2 text-xs text-recommendation">Conseillé</span>
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* Restauration */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#F4B183' }}></div>
          <span className="text-sm font-medium text-muted-foreground">Restauration</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {restaurantSlots.map((time) => {
            const blocked = isRestaurantSlotBlocked(data.date, time);
            return (
              <motion.button
                key={time}
                aria-label={time}
                aria-pressed={data.time === time}
                onClick={() => handleTimeSelect(time, blocked)}
                disabled={blocked}
                title={blocked ? 'Ce créneau n\'est plus disponible le 31 décembre' : undefined}
                className={`p-3 rounded-lg border-2 transition-all duration-200 font-medium ${
                  blocked
                    ? 'border-border bg-muted text-muted-foreground opacity-50 cursor-not-allowed'
                    : data.time === time
                      ? 'shadow-soft text-foreground'
                      : 'border-border bg-background text-foreground hover:opacity-80'
                }`}
                style={{
                  borderColor: !blocked && data.time === time ? (saturdayGroup ? 'hsl(var(--primary))' : '#F4B183') : undefined,
                  backgroundColor: !blocked && data.time === time ? (saturdayGroup ? 'hsl(var(--primary) / 0.15)' : 'rgba(244, 177, 131, 0.2)') : undefined,
                }}
                whileHover={blocked ? undefined : { scale: 1.02 }}
                whileTap={blocked ? undefined : { scale: 0.98 }}
              >
                {time}
                {recommended.includes(time) && <span className="block mx-auto w-fit rounded-full bg-recommendation/10 px-2 py-0.5 text-[10px] text-recommendation mt-1">Conseillé</span>}
                {blocked && <span className="block text-[10px] mt-0.5">Plus disponible</span>}
              </motion.button>
            );
          })}
        </div>
      </div>

      {saturdayGroup && data.time && restaurantSlots.includes(data.time) && recommended.length > 0 && busier.includes(data.time) && !recommended.includes(data.time) && (
        <div className="mb-6 rounded-lg border border-recommendation/20 p-3 text-sm">
          <p className="text-muted-foreground">Pour un accueil plus fluide, nous vous conseillons plutôt {recommended[0].replace(':', 'h')}.</p>
          <button type="button" onClick={() => onUpdate({ time: recommended[0] })} className="mt-2 text-recommendation underline underline-offset-4">
            Choisir {recommended[0]}
          </button>
          <p className="mt-2 text-xs text-muted-foreground">Vous pouvez aussi conserver votre choix.</p>
        </div>
      )}

      {isNewYearsEve2026(data.date) && (
        <div
          className="mb-6 p-3 rounded-lg border-2 text-left"
          style={{ borderColor: '#F4B183', backgroundColor: 'rgba(244, 177, 131, 0.1)' }}
        >
          <p className="text-sm text-foreground">
            🎉 <strong>Réveillon du 31 décembre</strong> — le créneau 22h30 en Restauration n'est plus disponible ce soir-là.
            Pour le Club, les réservations sont acceptées à partir de <strong>30 personnes minimum</strong>.
          </p>
        </div>
      )}

      {/* Club */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#C8A2FF' }}></div>
          <span className="text-sm font-medium text-muted-foreground">Club</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {clubSlots.map((time) => (
            <motion.button
              key={time}
              aria-label={time}
              aria-pressed={data.time === time}
              onClick={() => handleTimeSelect(time, false)}
              className={`p-3 rounded-lg border-2 transition-all duration-200 font-medium ${
                data.time === time
                  ? 'shadow-soft text-foreground'
                  : 'border-border bg-background text-foreground hover:opacity-80'
              }`}
              style={{
                borderColor: data.time === time ? (saturdayGroup ? 'hsl(var(--primary))' : '#C8A2FF') : undefined,
                backgroundColor: data.time === time ? (saturdayGroup ? 'hsl(var(--primary) / 0.15)' : 'rgba(200, 162, 255, 0.2)') : undefined,
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {time}
            </motion.button>
          ))}
        </div>
      </div>

      {isChampionsLeagueFinal && (
        <div
          className="mt-6 p-4 rounded-lg border-2 text-left"
          style={{
            borderColor: '#c9a84c',
            backgroundColor: 'rgba(201, 168, 76, 0.1)',
          }}
        >
          <p className="text-sm font-semibold mb-1" style={{ color: '#c9a84c' }}>
            ⚽ Finale de la Ligue des Champions
          </p>
          <p className="text-sm text-foreground">
            Pour la diffusion de la finale de la Ligue des Champions le 30 mai 2026,
            nous ne prenons pas de réservations. Merci de vous déplacer directement
            à l'avance pour garantir votre place lors de cet événement diffusé chez nous.
          </p>
        </div>
      )}

    </div>
  );
}
