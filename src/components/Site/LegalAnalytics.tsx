/** Shared factual visitor-analytics notice for the site's legal pages. */
export function LegalAnalytics() {
  return (
    <div className="space-y-3">
      <h2 className="font-playfair text-xl text-foreground mb-3">Statistiques de visites Lovable</h2>
      <p>
        Sur ce site, nous enregistrons les clics et autres actions seulement après votre accord
        sur la bannière. Si votre navigateur transmet un signal Global Privacy Control, nous ne
        les enregistrons jamais. Nous comptons les statistiques de base pour chaque visiteur,
        quel que soit votre choix sur notre bannière : pages visitées, temps passé sur les pages,
        vitesse de chargement et erreurs. Cette mesure n'utilise pas de cookies et ne vous identifie pas.
      </p>
      <p>
        Lovable mesure les pages visitées, la provenance des visites, le pays, le navigateur,
        le système d'exploitation, le type d'appareil, le temps passé, la vitesse de chargement,
        les erreurs et, selon votre choix, les clics sur les boutons et liens. Ces statistiques
        ne stockent rien sur votre appareil, ne conservent pas votre adresse IP et ne permettent
        pas de vous identifier. Les données détaillées sont conservées 90 jours et les résumés
        quotidiens pendant un an.
      </p>
      <p>
        Lovable collecte ces données pour nous. Sa{" "}
        <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
          politique de confidentialité
        </a>{" "}
        explique comment elles sont traitées.
      </p>
    </div>
  );
}