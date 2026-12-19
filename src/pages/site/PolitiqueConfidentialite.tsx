import { Link } from "react-router-dom";
import { Seo } from "@/components/Site/Seo";
import { LegalAnalytics } from "@/components/Site/LegalAnalytics";
import { SITE } from "@/lib/siteConfig";

const externalLink = "text-primary underline";

export default function PolitiqueConfidentialite() {
  return (
    <>
      <Seo title="Politique de confidentialité | Prince Palace Paris" description="Politique de confidentialité du Prince Palace." path="/politique-de-confidentialite" />
      <section className="container pt-32 sm:pt-40 pb-24 max-w-3xl">
        <h1 className="font-playfair text-4xl sm:text-5xl mb-4 break-words">Politique de confidentialité</h1>
        <p className="text-xs text-muted-foreground mb-10">Dernière mise à jour : 19 décembre 2026.</p>
        <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Responsable du traitement</h2>
            <p>SAS JAS (Prince Palace), SASU au capital de 100 000 €, immatriculée au RCS de Paris sous le numéro 535 165 849, siège social : 76/78 avenue des Champs-Élysées, 75008 Paris, est responsable des informations recueillies pour les réservations. Contact : <a href={`mailto:${SITE.email}`} className={`${externalLink} break-all`}>{SITE.email}</a> ou {SITE.phone}.</p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Informations recueillies et utilisation</h2>
            <p className="mb-4">Le nom et le téléphone sont nécessaires pour créer et gérer une réservation. L'e-mail, les notes et les allergies sont facultatives. Sans nom ou téléphone, la réservation ne peut pas être enregistrée ; sans e-mail, les messages de confirmation, de rappel et de suivi ne peuvent pas être envoyés par e-mail.</p>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[700px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border text-foreground">
                    <th className="py-3 pr-4 font-medium">Finalité</th>
                    <th className="py-3 pr-4 font-medium">Données</th>
                    <th className="py-3 pr-4 font-medium">Base légale</th>
                    <th className="py-3 pr-4 font-medium">Destinataires</th>
                    <th className="py-3 font-medium">Conservation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/60 align-top">
                    <td className="py-3 pr-4">Réservation et confirmations</td>
                    <td className="py-3 pr-4">Nom, téléphone, e-mail si fourni, date, heure, convives et notes</td>
                    <td className="py-3 pr-4">Exécution du service demandé</td>
                    <td className="py-3 pr-4">Restaurant, Lovable Cloud, Resend, Twilio</td>
                    <td className="py-3">3 ans</td>
                  </tr>
                  <tr className="border-b border-border/60 align-top">
                    <td className="py-3 pr-4">Rappels avant la visite</td>
                    <td className="py-3 pr-4">Coordonnées et détails de la réservation</td>
                    <td className="py-3 pr-4">Exécution du service demandé</td>
                    <td className="py-3 pr-4">Resend, Twilio, restaurant</td>
                    <td className="py-3">3 ans</td>
                  </tr>
                  <tr className="border-b border-border/60 align-top">
                    <td className="py-3 pr-4">Préparation du repas</td>
                    <td className="py-3 pr-4">Allergies et accord associé</td>
                    <td className="py-3 pr-4">Consentement explicite</td>
                    <td className="py-3 pr-4">Équipe du restaurant, Lovable Cloud</td>
                    <td className="py-3">Effacement quotidien pour les réservations passées</td>
                  </tr>
                  <tr className="border-b border-border/60 align-top">
                    <td className="py-3 pr-4">Remerciement et demande d'avis</td>
                    <td className="py-3 pr-4">Nom, e-mail et date de visite</td>
                    <td className="py-3 pr-4">Intérêt légitime à recueillir des retours sur le service</td>
                    <td className="py-3 pr-4">Resend, restaurant</td>
                    <td className="py-3">3 ans</td>
                  </tr>
                  <tr className="align-top">
                    <td className="py-3 pr-4">Mesure de l'origine des réservations</td>
                    <td className="py-3 pr-4">Source, campagne et identifiants publicitaires du lien</td>
                    <td className="py-3 pr-4">Intérêt légitime à mesurer les campagnes ; cookies publicitaires soumis au consentement</td>
                    <td className="py-3 pr-4">Lovable Cloud, Google</td>
                    <td className="py-3">3 ans avec la réservation ; stockage navigateur détaillé dans la politique de cookies</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4">Les paramètres publicitaires concernés sont gclid, gbraid, wbraid, utm_source, utm_campaign, utm_medium, utm_term et utm_content. Leur stockage dans votre navigateur est expliqué dans la <Link to="/politique-de-cookies" className={externalLink}>politique de cookies</Link>.</p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Allergies et accord du client</h2>
            <p>Les informations d'allergie sont facultatives. Elles ne sont enregistrées qu'avec votre accord explicite, donné en cochant la case prévue lors de la réservation, et servent uniquement à préparer votre repas. Seule l'équipe du restaurant les consulte pour en informer la cuisine. Elles ne sont envoyées dans aucun e-mail ni SMS.</p>
            <p className="mt-3">Les informations d'allergie et l'accord associé sont effacés automatiquement lors du passage quotidien de la tâche de suppression, pour les réservations de la veille et des jours précédents, y compris les réservations annulées. Cet effacement ne dépend ni de l'envoi d'un e-mail ni de l'ouverture du tableau de bord et conserve le reste de la réservation. Vous pouvez retirer votre accord en écrivant à {SITE.email}.</p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">D'où viennent les informations</h2>
            <p>Les informations peuvent être fournies directement par vous sur ce site. Elles peuvent aussi nous être transmises lorsque vous réservez par l'intermédiaire d'une plateforme telle qu'OpenTable ou TheFork : la confirmation reçue dans la boîte e-mail du restaurant est alors relevée pour enregistrer ou mettre à jour la réservation dans notre outil de gestion.</p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Destinataires, prestataires et transferts</h2>
            <p>Les informations sont accessibles à l'équipe du restaurant. Lovable Cloud héberge le site et les données de réservation. Resend reçoit l'adresse e-mail et le contenu nécessaire aux messages ; Twilio reçoit le numéro de téléphone et le contenu nécessaire aux SMS. Google intervient pour la mesure publicitaire, CookieYes pour la mémorisation du consentement et Cloudflare pour la sécurité du domaine. Le restaurant reçoit également une copie des e-mails de réservation. Les allergies restent exclues de ces messages.</p>
            <p className="mt-3">Certains prestataires peuvent traiter des données en dehors de l'Union européenne. Resend et Twilio documentent notamment l'utilisation de clauses contractuelles types pour les transferts concernés. Les politiques et documents de <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className={externalLink}>Lovable</a>, <a href="https://resend.com/legal/dpa/" target="_blank" rel="noopener noreferrer" className={externalLink}>Resend</a>, <a href="https://www.twilio.com/en-us/legal/data-protection-addendum" target="_blank" rel="noopener noreferrer" className={externalLink}>Twilio</a>, <a href="https://www.cookieyes.com/privacy-policy/" target="_blank" rel="noopener noreferrer" className={externalLink}>CookieYes</a>, <a href="https://policies.google.com/privacy?hl=fr" target="_blank" rel="noopener noreferrer" className={externalLink}>Google</a> et <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer" className={externalLink}>Cloudflare</a> précisent leurs propres modalités.</p>
            <p className="mt-3">Les données de réservation sont conservées 3 ans. À l'issue de cette durée, l'équipe du restaurant procède régulièrement à la suppression manuelle des anciennes réservations. Les allergies et leur accord sont effacés plus tôt, selon la règle ci-dessus.</p>
          </div>

          <LegalAnalytics />

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Cookies, hébergement et liens externes</h2>
            <p>Notre hébergeur dépose un cookie strictement nécessaire : il garantit que les pages chargées proviennent de la même version du site. Il ne contient aucune information vous concernant et expire dans un délai maximal de 7 jours. Les cookies publicitaires, la mémorisation des choix et les informations conservées dans le navigateur sont détaillés dans la <Link to="/politique-de-cookies" className={externalLink}>politique de cookies</Link>.</p>
            <p className="mt-3">Des liens permettent d'ouvrir WhatsApp, les réseaux sociaux ou nos autres sites. Lorsque vous les suivez, les services concernés reçoivent la visite et les informations que vous leur transmettez ; leurs propres politiques s'appliquent. Les données transmises lors d'un échange par e-mail ou d'une candidature sont utilisées pour répondre à votre demande. Les e-mails de contact et les candidatures sont conservés pendant 1 an.</p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Vos droits et contact</h2>
            <p>Vous pouvez demander l'accès, la rectification, l'effacement, la limitation, l'opposition ou la portabilité de vos données, selon les conditions prévues par la réglementation. Lorsque le traitement repose sur votre consentement, vous pouvez le retirer à tout moment. Vous pouvez également vous opposer aux demandes d'avis et définir des directives sur le sort de vos données après votre décès.</p>
            <p className="mt-3">Pour exercer vos droits, écrivez à <a href={`mailto:${SITE.email}`} className={`${externalLink} break-all`}>{SITE.email}</a> ou au siège social indiqué ci-dessus. Vous pouvez également déposer une réclamation auprès de la <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className={externalLink}>CNIL</a>.</p>
          </div>
          <p>Consultez également les <Link to="/mentions-legales" className={externalLink}>mentions légales</Link> et la <Link to="/politique-de-cookies" className={externalLink}>politique de cookies</Link>.</p>
        </div>
      </section>
    </>
  );
}
