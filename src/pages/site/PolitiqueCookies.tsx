import { Link } from "react-router-dom";
import { Seo } from "@/components/Site/Seo";
import { LegalAnalytics } from "@/components/Site/LegalAnalytics";
import { SITE } from "@/lib/siteConfig";

export default function PolitiqueCookies() {
  return (
    <>
      <Seo title="Politique de cookies | Prince Palace Paris" description="Politique de cookies du Prince Palace." path="/politique-de-cookies" />
      <section className="container pt-32 sm:pt-40 pb-24 max-w-3xl">
        <h1 className="font-playfair text-4xl sm:text-5xl mb-10">Politique de cookies</h1>
        <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Cookies et stockage dans le navigateur</h2>
            <p>Un cookie est un petit fichier enregistré par le navigateur. Le site utilise également le stockage local du navigateur pour conserver certains paramètres de réservation et de publicité. Ces mécanismes sont distincts des statistiques de visites Lovable, qui n'utilisent pas de cookies.</p>
          </div>
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Cookie strictement nécessaire de l'hébergement</h2>
            <p>Notre hébergeur dépose un cookie strictement nécessaire. Il garantit que chaque page chargée provient de la même version du site. Il ne contient aucune information vous concernant et expire dans un délai maximal de 7 jours. Ce cookie n'est pas bloqué par votre refus des cookies facultatifs.</p>
          </div>
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">CookieYes et vos préférences</h2>
            <p>CookieYes affiche la bannière et mémorise vos choix dans un cookie de consentement. Vous pouvez choisir « Accepter tout », « Tout rejeter » ou « Personnaliser ». Votre choix est transmis à Google Consent Mode : par défaut, les stockages publicitaires et de mesure d'audience sont refusés ; ils sont ajustés selon les catégories que vous acceptez.</p>
            <p className="mt-3">Pour modifier votre choix, utilisez le bouton « Préférences de consentement » de CookieYes, affiché en bas à gauche sur le site publié après fermeture de la bannière. Vous pouvez aussi supprimer les cookies dans les paramètres de votre navigateur pour être invité à choisir de nouveau. Le refus des cookies facultatifs n'empêche pas de demander une réservation.</p>
          </div>
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Google Ads et attribution des réservations</h2>
            <p>La balise Google Ads sert à mesurer les conversions après confirmation d'une réservation. Les cookies publicitaires Google dépendent des choix transmis par la bannière. Le refus du stockage ne signifie pas que la balise est retirée du site : Google Consent Mode peut transmettre des signaux sans cookies.</p>
            <p className="mt-3">Lorsqu'ils sont présents dans le lien de réservation, les identifiants gclid, gbraid, wbraid et les paramètres utm_source, utm_campaign, utm_medium, utm_term et utm_content sont mémorisés dans le stockage local sous des clés commençant par « pp_ ». Ils permettent de conserver l'origine de la demande pendant le parcours, puis sont transmis avec la réservation à Lovable Cloud. Ce stockage local n'a pas d'expiration automatique dans le site et n'est pas effacé par le bouton « Tout rejeter ». Vous pouvez le supprimer dans les paramètres du navigateur.</p>
          </div>
          <LegalAnalytics />
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Accès réservé à l'équipe</h2>
            <p>La connexion au tableau de bord interne conserve une session d'authentification dans le navigateur afin de maintenir l'accès de l'équipe. Elle n'est pas nécessaire pour effectuer une réservation publique.</p>
          </div>
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Informations complémentaires</h2>
            <p>Pour les données de réservation, leur durée de conservation et vos droits, consultez notre <Link to="/politique-de-confidentialite" className="text-primary underline">politique de confidentialité</Link>. Vous pouvez nous écrire à <a href={`mailto:${SITE.email}`} className="text-primary underline break-all">{SITE.email}</a>.</p>
            <p className="mt-3">Consultez également les <Link to="/mentions-legales" className="text-primary underline">mentions légales</Link>.</p>
          </div>
        </div>
      </section>
    </>
  );
}