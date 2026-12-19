import { Link } from "react-router-dom";
import { Seo } from "@/components/Site/Seo";
import { LegalAnalytics } from "@/components/Site/LegalAnalytics";
import { SITE } from "@/lib/siteConfig";

export default function PolitiqueCookies() {
  return (
    <>
      <Seo title="Politique de cookies | Prince Palace Paris" description="Politique de cookies du Prince Palace." path="/politique-de-cookies" />
      <section className="container pt-32 sm:pt-40 pb-24 max-w-3xl">
        <h1 className="font-playfair text-4xl sm:text-5xl mb-4">Politique de cookies</h1>
        <p className="text-xs text-muted-foreground mb-10">Dernière mise à jour : 19 décembre 2026.</p>
        <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Cookies et stockage dans le navigateur</h2>
            <p>Un cookie est un petit fichier enregistré par le navigateur. Le site utilise également le stockage local et le stockage de session pour conserver certains paramètres de réservation et de publicité. Ces mécanismes sont distincts des statistiques de visites Lovable, qui n'utilisent pas de cookies.</p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Cookies utilisés</h2>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[650px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border text-foreground">
                    <th className="py-3 pr-4 font-medium">Nom</th>
                    <th className="py-3 pr-4 font-medium">Fournisseur</th>
                    <th className="py-3 pr-4 font-medium">Finalité</th>
                    <th className="py-3 pr-4 font-medium">Durée</th>
                    <th className="py-3 font-medium">Catégorie</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/60 align-top">
                    <td className="py-3 pr-4 font-mono text-xs">__dpl</td>
                    <td className="py-3 pr-4">Lovable</td>
                    <td className="py-3 pr-4">Charger chaque page depuis la même version du site</td>
                    <td className="py-3 pr-4">7 jours</td>
                    <td className="py-3">Strictement nécessaire</td>
                  </tr>
                  <tr className="border-b border-border/60 align-top">
                    <td className="py-3 pr-4 font-mono text-xs">__cf_bm</td>
                    <td className="py-3 pr-4">Cloudflare</td>
                    <td className="py-3 pr-4">Sécurité et protection contre le trafic malveillant</td>
                    <td className="py-3 pr-4">30 minutes</td>
                    <td className="py-3">Strictement nécessaire</td>
                  </tr>
                  <tr className="border-b border-border/60 align-top">
                    <td className="py-3 pr-4 font-mono text-xs">cookieyes-consent</td>
                    <td className="py-3 pr-4">CookieYes</td>
                    <td className="py-3 pr-4">Mémoriser vos choix de consentement</td>
                    <td className="py-3 pr-4">1 an</td>
                    <td className="py-3">Gestion du consentement</td>
                  </tr>
                  <tr className="border-b border-border/60 align-top">
                    <td className="py-3 pr-4 font-mono text-xs">_gcl_au</td>
                    <td className="py-3 pr-4">Google Ads</td>
                    <td className="py-3 pr-4">Mesurer les conversions publicitaires</td>
                    <td className="py-3 pr-4">90 jours</td>
                    <td className="py-3">Publicitaire, après accord</td>
                  </tr>
                  <tr className="align-top">
                    <td className="py-3 pr-4 font-mono text-xs">_gcl_*</td>
                    <td className="py-3 pr-4">Google Ads</td>
                    <td className="py-3 pr-4">Associer une réservation à un clic publicitaire</td>
                    <td className="py-3 pr-4">Variable selon le cookie</td>
                    <td className="py-3">Publicitaire, après accord</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4">Les cookies strictement nécessaires ne sont pas bloqués par le refus des cookies facultatifs. Les durées ci-dessus ont été relevées sur le site publié le 19 décembre 2026 ; Google peut utiliser d'autres cookies de la famille <code className="font-mono text-xs">_gcl_*</code> après un clic publicitaire.</p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">CookieYes et vos préférences</h2>
            <p>CookieYes affiche la bannière et mémorise vos choix dans le cookie <code className="font-mono text-xs">cookieyes-consent</code>. Vous pouvez choisir « Accepter tout », « Tout rejeter » ou « Personnaliser ». Votre choix est transmis à Google Consent Mode : par défaut, les stockages publicitaires et de mesure d'audience sont refusés ; ils sont ajustés selon les catégories que vous acceptez.</p>
            <p className="mt-3">Pour modifier votre choix, utilisez le bouton « Préférences de consentement » de CookieYes, affiché en bas à gauche sur le site publié après fermeture de la bannière. Vous pouvez aussi supprimer les cookies dans les paramètres de votre navigateur pour être invité à choisir de nouveau. Le refus des cookies facultatifs n'empêche pas de demander une réservation.</p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Google Ads et attribution des réservations</h2>
            <p>La balise Google Ads sert à mesurer les conversions après confirmation d'une réservation. Les cookies publicitaires Google dépendent des choix transmis par la bannière. Le refus du stockage ne signifie pas que la balise est retirée du site : Google Consent Mode peut transmettre des signaux sans cookies.</p>
          </div>

          <div>
            <h2 className="font-playfair text-xl text-foreground mb-3">Stockage local et de session</h2>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[650px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border text-foreground">
                    <th className="py-3 pr-4 font-medium">Clés</th>
                    <th className="py-3 pr-4 font-medium">Finalité</th>
                    <th className="py-3 pr-4 font-medium">Durée</th>
                    <th className="py-3 font-medium">Effacement</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/60 align-top">
                    <td className="py-3 pr-4 font-mono text-xs">pp_utm_*, pp_gclid, pp_gbraid, pp_wbraid</td>
                    <td className="py-3 pr-4">Conserver l'origine publicitaire de la demande pendant le parcours de réservation</td>
                    <td className="py-3 pr-4">Aucune expiration automatique dans le site</td>
                    <td className="py-3">Paramètres du navigateur ; non effacés par « Tout rejeter »</td>
                  </tr>
                  <tr className="border-b border-border/60 align-top">
                    <td className="py-3 pr-4 font-mono text-xs">pp_google_ads, pp_ads_campaign_kind</td>
                    <td className="py-3 pr-4">Mémoriser le type de campagne pendant le parcours</td>
                    <td className="py-3 pr-4">Session de l'onglet</td>
                    <td className="py-3">Fermeture de l'onglet ou paramètres du navigateur</td>
                  </tr>
                  <tr className="align-top">
                    <td className="py-3 pr-4 font-mono text-xs">gads_conv_*</td>
                    <td className="py-3 pr-4">Éviter l'envoi répété d'une même conversion</td>
                    <td className="py-3 pr-4">Session de l'onglet</td>
                    <td className="py-3">Fermeture de l'onglet ou paramètres du navigateur</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4">Les paramètres mémorisés peuvent être transmis avec la réservation à Lovable Cloud. Vous pouvez supprimer ces stockages dans les paramètres de votre navigateur.</p>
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
