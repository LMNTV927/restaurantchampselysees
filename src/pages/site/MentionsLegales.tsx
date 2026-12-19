import { Seo } from "@/components/Site/Seo";
import { SITE } from "@/lib/siteConfig";

export default function MentionsLegales() {
  return (
    <>
      <Seo
        title="Mentions légales & CGU | Prince Palace Paris"
        description="Mentions légales, conditions générales d'utilisation et politique de confidentialité du site du Prince Palace, Paris 8."
        path="/mentions-legales"
      />

      <section className="container pt-32 sm:pt-40 pb-24 max-w-3xl">
        <h1 className="font-playfair text-4xl sm:text-5xl mb-10">Mentions légales & CGU</h1>

        <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Éditeur du site</h2>
            <p>
              SAS JAS (Prince Palace), société par actions simplifiée à associé unique au capital
              de 100 000 €, immatriculée au RCS de Paris sous le numéro 535 165 849. Siège social :
              76/78 avenue des Champs-Élysées, 75008 Paris. Directeur de la publication : Alireza
              Ghareh Gozloo dit James Ghareh. Téléphone : {SITE.phone}. E-mail : {SITE.email}.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Hébergement</h2>
            <p>
              Le site est hébergé par Lovable Labs Sweden AB, Regeringsgatan 25, 111 53 Stockholm,
              Suède. Contact : privacy@lovable.dev.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Propriété intellectuelle</h2>
            <p>
              L'ensemble des contenus présents sur ce site (textes, photographies, logos, éléments
              graphiques) est protégé. Toute reproduction, même partielle, est interdite sans
              autorisation écrite préalable.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Réservations</h2>
            <p>
              Les réservations effectuées en ligne donnent lieu à une confirmation par e-mail et par
              SMS. Elles peuvent être modifiées ou annulées à l'aide des liens fournis dans cette
              confirmation. En cas de forte affluence, l'établissement se réserve la possibilité
              d'adapter le placement des tables.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Données personnelles</h2>
            <p>
              Lors d'une réservation, nous collectons votre nom, votre téléphone, votre e-mail, la
              date, l'heure, le nombre de convives et vos notes éventuelles, afin de gérer votre
              venue. Ces données sont conservées 3 ans, sauf les informations d'allergie, effacées
              le lendemain de votre venue. Elles sont traitées par nos prestataires : Lovable (page
              de réservation), Resend (e-mails) et Twilio (SMS). Vous disposez d'un droit d'accès,
              de rectification, d'effacement, de limitation, d'opposition et de portabilité, en
              écrivant à {SITE.email}. Vous pouvez aussi déposer une réclamation auprès de la CNIL
              (www.cnil.fr).
            </p>
            <p className="mt-3">
              Les informations d'allergie sont facultatives. Elles ne sont enregistrées qu'avec votre
              accord, donné en cochant une case lors de la réservation, et servent uniquement à
              préparer votre repas. Seule l'équipe du restaurant les consulte. Elles sont effacées
              automatiquement le lendemain de votre venue. Vous pouvez retirer votre accord à tout
              moment en écrivant à {SITE.email}.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Cookies et mesure d'audience</h2>
            <p>
              Ce site utilise des cookies nécessaires à son fonctionnement et, avec votre accord,
              des cookies de mesure d'audience et de publicité (Google). Vous pouvez modifier votre
              choix à tout moment avec le bouton cookies en bas à gauche de l'écran.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Responsabilité</h2>
            <p>
              L'établissement s'efforce d'assurer l'exactitude des informations publiées. Sa
              responsabilité ne saurait être engagée en cas d'erreur, d'omission ou d'indisponibilité
              temporaire du site.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
