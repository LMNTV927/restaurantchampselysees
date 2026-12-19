import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { BookingData } from '../BookingForm';
import { Checkbox } from '@/components/ui/checkbox';
import { phoneError, emailError } from '@/lib/contactValidation';
import { cleanAllergies } from '@/lib/allergyConsent';

interface ContactStepProps {
  data: BookingData;
  onUpdate: (updates: Partial<BookingData>) => void;
}

export function ContactStep({ data, onUpdate }: ContactStepProps) {
  const phoneMsg = data.customerPhone.trim() ? phoneError(data.customerPhone) : null;
  const emailMsg = emailError(data.customerEmail);
  const hasAllergies = cleanAllergies(data.allergies) !== null;

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h4 className="text-xl font-playfair font-semibold text-foreground mb-2">
          Vos coordonnées
        </h4>
        <p className="text-muted-foreground">
          Nous avons besoin de quelques informations pour confirmer votre réservation
        </p>
      </div>
      
      <div className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-sm font-medium text-foreground">
            Nom complet *
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Votre nom et prénom"
            value={data.customerName}
            onChange={(e) => onUpdate({ customerName: e.target.value })}
            className="premium-input mt-1"
            required
          />
        </div>
        
        <div>
          <Label htmlFor="phone" className="text-sm font-medium text-foreground">
            Numéro de téléphone *
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+33 6 12 34 56 78"
            value={data.customerPhone}
            onChange={(e) => onUpdate({ customerPhone: e.target.value })}
            className="premium-input mt-1"
            required
          />
          {phoneMsg ? (
            <p className="text-xs text-destructive mt-1">{phoneMsg}</p>
          ) : (
            <p className="text-xs text-muted-foreground mt-1">
              Nous vous contacterons uniquement en cas de besoin concernant votre réservation
            </p>
          )}
        </div>
        
        <div>
          <Label htmlFor="email" className="text-sm font-medium text-foreground">
            Adresse email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="votre@email.com"
            value={data.customerEmail || ''}
            onChange={(e) => onUpdate({ customerEmail: e.target.value })}
            className="premium-input mt-1"
          />
          {emailMsg && <p className="text-xs text-destructive mt-1">{emailMsg}</p>}
        </div>

        
        <div>
          <Label htmlFor="notes" className="text-sm font-medium text-foreground">
            Notes particulières (optionnel)
          </Label>
          <Textarea
            id="notes"
            placeholder="Préférences, occasion spéciale..."
            value={data.notes || ''}
            onChange={(e) => onUpdate({ notes: e.target.value })}
            className="premium-input mt-1 min-h-[80px]"
            rows={3}
          />
        </div>

        <div>
          <Label htmlFor="allergies" className="text-sm font-medium text-foreground">
            Allergies (optionnel)
          </Label>
          <Textarea
            id="allergies"
            placeholder="Ex. : arachides, gluten, fruits de mer..."
            value={data.allergies || ''}
            maxLength={500}
            onChange={(e) => {
              const allergies = e.target.value;
              onUpdate(allergies.trim() ? { allergies } : { allergies, allergyConsent: false });
            }}
            className="premium-input mt-1 min-h-[60px]"
            rows={2}
          />
          {hasAllergies && (
            <div className="flex items-start gap-3 mt-3 text-left">
              <Checkbox
                id="allergy-consent"
                checked={data.allergyConsent === true}
                onCheckedChange={(checked) => onUpdate({ allergyConsent: checked === true })}
                className="mt-0.5"
              />
              <div>
                <Label htmlFor="allergy-consent" className="text-sm text-foreground leading-snug cursor-pointer">
                  J'accepte que le Prince Palace utilise mes informations d'allergie pour préparer mon repas
                </Label>
                {!data.allergyConsent && (
                  <p className="text-xs text-destructive mt-1">
                    Cochez cette case pour continuer, ou effacez vos allergies.
                  </p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  En savoir plus :{' '}
                  <a
                    href="/mentions-legales"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-foreground"
                  >
                    confidentialité
                  </a>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}