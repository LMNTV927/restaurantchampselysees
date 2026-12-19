import { Seo } from "@/components/Site/Seo";
import { SITE } from "@/lib/siteConfig";
import { Link } from "react-router-dom";
import { LegalAnalytics } from "@/components/Site/LegalAnalytics";

export default function MentionsLegales() {
  return (
    <>
      <Seo
        title="Mentions légales | Prince Palace Paris"
        description="Mentions légales du Prince Palace, Paris 8 : éditeur, hébergeur, réservations, données personnelles et liens vers les politiques de confidentialité et de cookies."
        path="/mentions-legales"
      />

      <section className="container pt-32 sm:pt-40 pb-24 max-w-3xl">
        <h1 className="font-playfair text-4xl sm:text-5xl mb-4">Mentions légales</h1>
        <p className="text-xs text-muted-foreground mb-10">Dernière mise à jour : 19 décembre 2026.</p>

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
              SMS. Lorsque les coordonnées sont fournies, un rappel peut être envoyé avant la visite
              et un e-mail de remerciement avec demande d'avis peut suivre celle-ci. Les réservations
              peuvent être modifiées ou annulées à l'aide des liens fournis dans la confirmation. En
              cas de forte affluence, l'établissement se réserve la possibilité d'adapter le placement
              des tables.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Données personnelles</h2>
            <p>
              Lors d'une réservation, nous collectons votre nom, votre téléphone, votre e-mail, la
              date, l'heure, le nombre de convives et vos notes éventuelles, afin de gérer votre
              venue. Ces données sont conservées 3 ans, puis l'équipe du restaurant procède
              régulièrement à la suppression manuelle des anciennes réservations, sauf les informations d'allergie, effacées
              lors du passage quotidien prévu pour les réservations passées. Elles sont traitées par nos prestataires : Lovable (page
              de réservation), Resend (e-mails) et Twilio (SMS). Vous disposez d'un droit d'accès,
              de rectification, d'effacement, de limitation, d'opposition et de portabilité, en
              écrivant à {SITE.email}. Vous pouvez aussi déposer une réclamation auprès de la CNIL
              (www.cnil.fr).
            </p>
            <p className="mt-3">
              Les informations d'allergie sont facultatives. Elles ne sont enregistrées qu'avec votre
              accord, donné en cochant une case lors de la réservation, et servent uniquement à
              préparer votre repas. Seule l'équipe du restaurant les consulte. Elles sont effacées
              automatiquement lors du passage quotidien prévu pour les réservations de la veille et
              des jours précédents, y compris les réservations annulées. Vous pouvez retirer votre
              accord à tout moment en écrivant à {SITE.email}.
            </p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Cookies et mesure d'audience</h2>
            <p>
              Notre hébergeur dépose un cookie strictement nécessaire pour garantir que les pages
              chargées proviennent de la même version du site. Il ne contient aucune information
              vous concernant et expire dans un délai maximal de 7 jours. CookieYes mémorise vos
              préférences et transmet votre choix à Google Consent Mode pour les cookies facultatifs.
              Vous pouvez rouvrir la bannière avec le bouton « Préférences de consentement » en bas
              à gauche du site publié.
            </p>
            <p className="mt-3">
              Les données de réservation, les destinataires et vos droits sont détaillés dans notre{" "}
              <Link to="/politique-de-confidentialite" className="text-primary underline">politique de confidentialité</Link>.
              Les cookies publicitaires et les paramètres d'attribution conservés dans le navigateur
              sont décrits dans notre{" "}
              <Link to="/politique-de-cookies" className="text-primary underline">politique de cookies</Link>.
            </p>
          </div>

          <LegalAnalytics />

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
