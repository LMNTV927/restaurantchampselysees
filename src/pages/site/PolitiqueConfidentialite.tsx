import { Link } from "react-router-dom";
import { Seo } from "@/components/Site/Seo";
import { LegalAnalytics } from "@/components/Site/LegalAnalytics";
import { SITE } from "@/lib/siteConfig";

export default function PolitiqueConfidentialite() {
  return (
    <>
      <Seo title="Politique de confidentialité | Prince Palace Paris" description="Politique de confidentialité du Prince Palace." path="/politique-de-confidentialite" />
      <section className="container pt-32 sm:pt-40 pb-24 max-w-3xl">
        <h1 className="font-playfair text-4xl sm:text-5xl mb-10 break-words">Politique de confidentialité</h1>
        <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Responsable du traitement</h2>
            <p>SAS JAS (Prince Palace), SASU au capital de 100 000 €, immatriculée au RCS de Paris sous le numéro 535 165 849, siège social : 76/78 avenue des Champs-Élysées, 75008 Paris, est responsable des informations recueillies pour les réservations. Contact : <a href={`mailto:${SITE.email}`} className="text-primary underline break-all">{SITE.email}</a> ou {SITE.phone}.</p>
          </div>
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Informations recueillies et utilisation</h2>
            <p>Lors d'une réservation, nous recueillons votre nom, votre téléphone, votre e-mail lorsqu'il est renseigné, la date, l'heure, le nombre de convives et vos notes éventuelles. Ces informations servent à gérer votre venue, envoyer les confirmations et communiquer avec vous au sujet de votre réservation. La gestion de la réservation repose sur l'exécution du service demandé.</p>
            <p className="mt-3">La source de réservation et les paramètres publicitaires présents dans l'adresse du lien (gclid, gbraid, wbraid, utm_source, utm_campaign, utm_medium, utm_term et utm_content) peuvent être associés à votre réservation pour mesurer l'origine des demandes. Leur stockage dans votre navigateur est expliqué dans la <Link to="/politique-de-cookies" className="text-primary underline">politique de cookies</Link>.</p>
          </div>
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Allergies et accord du client</h2>
            <p>Les informations d'allergie sont facultatives. Elles ne sont enregistrées qu'avec votre accord explicite, donné en cochant la case prévue lors de la réservation, et servent uniquement à préparer votre repas. Seule l'équipe du restaurant les consulte pour en informer la cuisine. Elles ne sont envoyées dans aucun e-mail ni SMS.</p>
            <p className="mt-3">Les informations d'allergie et l'accord associé sont effacés automatiquement lors du passage quotidien de la tâche de suppression, pour les réservations de la veille et des jours précédents, y compris les réservations annulées. Cet effacement ne dépend ni de l'envoi d'un e-mail ni de l'ouverture du tableau de bord et conserve le reste de la réservation. Vous pouvez retirer votre accord en écrivant à {SITE.email}.</p>
          </div>
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Destinataires et conservation</h2>
            <p>Les informations sont accessibles à l'équipe du restaurant pour gérer les réservations. Lovable Cloud héberge le site et conserve les données de réservation. Resend reçoit l'adresse e-mail et le contenu nécessaire à l'envoi des messages ; Twilio reçoit le numéro de téléphone et le contenu nécessaire à l'envoi des SMS. Le restaurant reçoit également une copie des e-mails de réservation. Les allergies restent exclues de ces messages.</p>
            <p className="mt-3">Les données de réservation sont conservées 3 ans, à l'exception des allergies et de leur accord, effacés selon la règle ci-dessus. Pour les pratiques propres aux prestataires, consultez les politiques de <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline">Lovable</a>, <a href="https://resend.com/legal/privacy-policy/" target="_blank" rel="noopener noreferrer" className="text-primary underline">Resend</a> et <a href="https://www.twilio.com/en-us/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline">Twilio</a>.</p>
          </div>
          <LegalAnalytics />
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Cookies, hébergement et liens externes</h2>
            <p>Notre hébergeur dépose un cookie strictement nécessaire : il garantit que les pages chargées proviennent de la même version du site. Il ne contient aucune information vous concernant et expire dans un délai maximal de 7 jours. Les cookies publicitaires, la mémorisation des choix et les informations conservées dans le navigateur sont détaillés dans la <Link to="/politique-de-cookies" className="text-primary underline">politique de cookies</Link>.</p>
            <p className="mt-3">Des liens permettent d'ouvrir WhatsApp, les réseaux sociaux ou nos autres sites. Lorsque vous les suivez, les services concernés reçoivent la visite et les informations que vous leur transmettez ; leurs propres politiques s'appliquent. Les données transmises lors d'un échange par e-mail ou d'une candidature sont utilisées pour répondre à votre demande.</p>
          </div>
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Vos droits et contact</h2>
            <p>Vous pouvez demander l'accès, la rectification, l'effacement, la limitation, l'opposition ou la portabilité de vos données, selon les conditions prévues par la réglementation, en écrivant à <a href={`mailto:${SITE.email}`} className="text-primary underline break-all">{SITE.email}</a> ou au siège social indiqué ci-dessus. Vous pouvez également déposer une réclamation auprès de la <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-primary underline">CNIL</a>.</p>
          </div>
          <p>Consultez également les <Link to="/mentions-legales" className="text-primary underline">mentions légales</Link> et la <Link to="/politique-de-cookies" className="text-primary underline">politique de cookies</Link>.</p>
        </div>
      </section>
    </>
  );
}