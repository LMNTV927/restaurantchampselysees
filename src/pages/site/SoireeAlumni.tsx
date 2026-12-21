import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Seo } from "@/components/Site/Seo";
import { HeroSection } from "@/components/Site/HeroSection";
import { Reveal } from "@/components/Site/Reveal";
import { SITE, whatsappLink } from "@/lib/siteConfig";
import hero from "@/assets/site/restaurant-table.jpg";
import cocktail from "@/assets/site/hero-lounge.jpg";

const ALUMNI_MESSAGE =
  "Bonjour Prince Palace, notre association d'anciens élèves prépare une soirée alumni. École ou promo concernée : ... / Date envisagée : ... / Nombre d'inscrits et estimation des présents : ... / Format souhaité (debout, assis ou mixte) : ... / Devis au nom de l'association avec SIRET : oui ou non";

const arbitrages = [
  {
    title: "Le carton porte le prénom et l'année de sortie",
    text: "Sans année de diplôme, un carton nominatif ne dit rien à personne : deux anciens de promotions voisines cherchent un souvenir commun sans savoir qu'ils ont suivi les mêmes cours à deux ans d'écart. Le secteur d'activité, ajouté en troisième ligne, sert ceux qui viennent pour le réseau.",
  },
  {
    title: "Tables par promo ou tables mélangées",
    text: "Dès une douzaine d'inscrits d'une même année, la promo mérite sa tablée : de toute façon elle racontera ses souvenirs debout. En dessous, on compose des tables de deux ou trois promotions, en séparant le groupe d'amis qui aurait passé la soirée ensemble.",
  },
  {
    title: "Deux tarifs : adhérent et non-adhérent",
    text: "Le tarif adhérent récompense la cotisation versée en début d'année ; le tarif non-adhérent figure à côté sur le formulaire d'inscription. Sans cette distinction par écrit, le trésorier réclame des compléments après la soirée.",
  },
  {
    title: "Le conjoint : une décision qui change l'effectif",
    text: "Une réunion d'anciens reste entre soi, et laisser chacun venir accompagné brouille le comptage des couverts. Si le bureau l'accepte, il l'écrit avec un tarif distinct et une date limite.",
  },
];

const reperes = [
  {
    title: "Un panneau, une ligne par année de diplôme",
    text: "Posé près de l'entrée, avec une colonne par décennie, il sert de plan de salle et de premier sujet de conversation. Un support réinscriptible évite de le réimprimer chaque année.",
  },
  {
    title: "Un seul discours : le mot du bureau de l'association",
    text: "Quatre minutes suffisent : l'année écoulée, la bourse attribuée ou la caisse de solidarité, la date de la prochaine assemblée. Si le directeur de l'école est là, il salue en deux phrases et rend le micro.",
  },
  {
    title: "La photo, une par promo, après le dessert",
    text: "La photo de tout le monde réuni se rate toujours ; celle d'une année prise vers 22h, quand la table s'est détendue, se regarde encore longtemps. Un trépied et un endroit éclairé près de la scène règlent le problème.",
  },
];

const creneaux = [
  "19h — ouverture de l'espace réservé, vestiaire et premier verre debout",
  "19h45 — les derniers arrivés consultent le panneau des promos",
  "20h15 — passage à table, après un apéritif qui absorbe les retards",
  "20h50 — mot de l'association en quatre minutes, avant que la salle ne décroche",
  "22h — dessert, photo par année de diplôme et bar ouvert",
  "minuit — DJ puis piste ouverte du jeudi au dimanche ; fermeture à minuit du lundi au mercredi",
];

const formats = [
  {
    title: "Jusqu'à quarante convives : une promo fête ses retrouvailles",
    text: "Dix ou vingt ans après, la tablée tient dans un espace dédié dès dix personnes. L'établissement ne sert que le soir : la soirée commence à 19h et se termine à table.",
  },
  {
    title: "Cinquante à cent cinquante : plusieurs promos, un verre puis le repas",
    text: "Une partie de la salle est privatisée. Le premier verre accueille les années éparpillées, puis les convives rejoignent des tables mélangées qui laissent encore le temps de circuler avant le dessert.",
  },
  {
    title: "Cent cinquante à cinq cents : la réunion annuelle de l'association",
    text: "Toute la salle est occupée et la formule debout convient mieux qu'un long dîner si l'objectif reste de voir tout le monde. Ceux qui veulent prolonger basculent sur la piste après minuit.",
  },
];

const faq = [
  {
    q: "Une association d'anciens élèves peut-elle privatiser le restaurant pour sa soirée annuelle ?",
    a: "Oui. Un espace réservé existe dès dix personnes, une privatisation partielle de cinquante à cent cinquante convives, et jusqu'à cinq cents places debout dans le lieu entier, soit environ deux cent cinquante couverts assis.",
  },
  {
    q: "Comment le devis est-il établi si c'est l'association qui règle ?",
    a: "Le devis porte le nom de l'association et son SIRET, avec le détail poste par poste du repas, des boissons et de l'espace. Ce format se joint sans retouche au dossier présenté en conseil d'administration ou en assemblée générale.",
  },
  {
    q: "Faut-il choisir un dîner assis ou un cocktail pour des retrouvailles ?",
    a: "Pour une seule promo, le dîner assis tient la soirée. Au-delà de trois ou quatre années représentées, l'apéritif debout puis le repas à tables mélangées laisse à chacun le temps de retrouver ses camarades ; la formule entièrement debout convient quand l'année est nombreuse.",
  },
  {
    q: "Quel délai prévoir entre l'annonce et la soirée ?",
    a: "Quatre à six semaines suffisent pour une réunion annuelle, davantage si les anciens résident hors de France. Fixer la date limite de réponse dix jours avant la soirée permet de communiquer au restaurant un effectif fiable.",
  },
  {
    q: "Les anciens peuvent-ils venir accompagnés ?",
    a: "C'est le bureau qui tranche, et la réponse doit figurer sur le formulaire d'inscription. Si les conjoints sont admis, un tarif distinct et une date limite évitent de découvrir la veille que le comptage des couverts a doublé.",
  },
  {
    q: "À quelle heure la soirée peut-elle se terminer ?",
    a: "Du lundi au mercredi, l'établissement ferme à minuit. Du jeudi au dimanche, le DJ prend le relais à minuit et la soirée se poursuit jusqu'à 5h du matin ; après 22h, l'entrée se fait par le 59 rue de Ponthieu.",
  },
];

export default function SoireeAlumni() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Soirée alumni : retrouvailles d'anciens élèves au restaurant à Paris",
      description:
        "Organiser une soirée alumni à Paris 8 : cartons par année de promo, plan de table, no-show des inscriptions, déroulé de 19h à minuit et formats de 10 à 500 convives.",
      author: { "@type": "Organization", name: "Prince Palace" },
      publisher: { "@type": "Organization", name: "Prince Palace" },
      mainEntityOfPage: "https://restaurantchampselysees.fr/soiree-alumni-anciens-eleves-paris",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <>
      <Seo
        title="Soirée alumni à Paris 8e | Retrouvailles anciens élèves"
        description="Soirée alumni à Paris 8 : cartons par année de promo, plan de table, no-show des inscriptions, déroulé de 19h à minuit et formats de 10 à 500 convives."
        path="/soiree-alumni-anciens-eleves-paris"
        jsonLd={jsonLd}
      />

      <HeroSection
        image={hero}
        alt="Planche à partager et assiettes servies à table au Prince Palace, dîner de retrouvailles d'anciens élèves à Paris"
        priority
      >
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.35em] text-primary text-xs sm:text-sm mb-5">
            Soirée alumni
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Soirée alumni : retrouvailles d'anciens élèves au restaurant à Paris
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
            Une école, trente ans de diplômés, et une seule soirée pour les faire se croiser. Ce qui
            se prépare n'est pas la décoration de la salle : c'est le carton nominatif, le plan des
            tables et le nombre de couverts réellement occupés.
          </p>
          <a
            href={whatsappLink(ALUMNI_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-button inline-block bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
          >
            Demander un devis alumni
          </a>
        </div>
      </HeroSection>

      <article className="container py-20 sm:py-28 max-w-3xl">
        <Reveal>
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Une soirée alumni se juge aux promos qui se croisent
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Les anciens d'une école ne forment pas un groupe : la même salle réunit des diplômés
            séparés par trente ans et deux camarades de promotion qui ne se sont pas revus depuis un
            oral. Ce qui décide de la réussite de la soirée n'est donc ni le menu ni la décoration,
            mais ce qui est prévu pour que ces gens se parlent.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            L'établissement reçoit les groupes dès 17h, mais un ancien sort rarement du bureau avant
            18h30. Le premier verre debout sert exactement à cela : il laisse tourner la salle le
            temps que les promotions se repèrent, avant de placer chacun.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Quatre arbitrages que le bureau tranche avant l'annonce
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Le bureau de l'association règle ces points en amont : ils se corrigent mal la veille
            du dîner.
          </p>
          <div className="space-y-8">
            {arbitrages.map((item) => (
              <div key={item.title}>
                <h3 className="font-playfair text-xl mb-2 text-primary">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Le no-show est le seul chiffre qui compte
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Un formulaire affiche volontiers quatre-vingt-dix inscriptions pour soixante présents :
            les anciens s'inscrivent le jour de l'annonce, puis un déplacement professionnel passe
            par-dessus. Annoncer l'effectif au restaurant la veille à 15h, puis le matin même,
            évite de dresser vingt couverts inutiles.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Demander une participation symbolique en ligne, même une dizaine d'euros déduits du prix
            du dîner, réduit nettement les désistements de dernière minute. Fixer une date limite
            dix jours avant et rappeler la soirée par un message unique suffit pour le reste.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Le panneau des promos et la photo par année
          </h2>
          <div className="space-y-8">
            {reperes.map((item) => (
              <div key={item.title}>
                <h3 className="font-playfair text-xl mb-2 text-primary">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Qui paie : cotisations, école et parrains de promo
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Une association d'anciens élèves tient ses comptes en assemblée générale, avec la
            cotisation pour recette régulière et parfois une subvention de l'école ou de la mairie.
            La proposition se demande donc au nom de l'association et de son SIRET, détaillée poste
            par poste — repas, boissons, espace — pour être votée en conseil.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            L'école finance parfois une partie de la salle au titre des relations anciens élèves, et
            certaines entreprises règlent une table entière pour leurs diplômés. Le parrainage se
            mentionne sur le panneau des promos, jamais au micro.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Un déroulé de 19h à minuit
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Le minutage ci-dessous vaut pour une soirée de semaine ; un samedi laisse davantage de
            marge sur la fin.
          </p>
          <ul className="space-y-3 mb-8">
            {creneaux.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
          <img
            src={cocktail}
            alt="Cocktail bleu servi dans un verre à pied, verre d'accueil d'une soirée alumni au Prince Palace"
            width={1920}
            height={1080}
            loading="lazy"
            className="rounded-2xl w-full object-cover aspect-video border border-primary/20"
          />
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois formats selon le nombre d'anciens attendus
          </h2>
          <div className="space-y-8">
            {formats.map((item) => (
              <div key={item.title}>
                <h3 className="font-playfair text-xl mb-2 text-primary">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            La fin de soirée et l'entrée par la rue de Ponthieu
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Après 22h, l'entrée se fait par le 59 rue de Ponthieu : le rappeler dans le message de
            la veille évite que les retardataires tournent sur les Champs-Élysées. Les stations
            George V et Franklin D. Roosevelt desservent les deux portes.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Pour une seule promotion, la page du{" "}
            <Link to="/diner-groupe-restaurant-paris" className="text-primary hover:underline">
              dîner de groupe
            </Link>{" "}
            détaille l'assemblage des tables ; pour une soirée qui se prolonge en piste, celle de la{" "}
            <Link to="/soiree-dansante-paris" className="text-primary hover:underline">
              soirée dansante
            </Link>{" "}
            explique la bascule du dessert vers le DJ. Les volumes au-delà de deux cent cinquante
            convives sont décrits dans la{" "}
            <Link to="/privatisation-restaurant-paris" className="text-primary hover:underline">
              privatisation du restaurant
            </Link>
            . Le restaurant se trouve au 76 avenue des Champs-Élysées, avec la seconde entrée au 59
            rue de Ponthieu, 75008 Paris — téléphone {SITE.phone}.
          </p>
        </Reveal>
      </article>

      <section className="container py-20 sm:py-28 border-t border-primary/10">
        <Reveal className="max-w-2xl mb-14">
          <p className="uppercase tracking-[0.3em] text-primary text-xs mb-4">Questions fréquentes</p>
          <h2 className="font-playfair text-3xl sm:text-4xl">
            Soirée alumni : vos questions
          </h2>
        </Reveal>
        <Reveal className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={i} value={`alumni-${i}`} className="border-primary/15">
                <AccordionTrigger className="text-left font-playfair text-lg">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>

      <section className="border-t border-primary/10 bg-gradient-subtle">
        <div className="container py-20 text-center">
          <Reveal>
            <h2 className="font-playfair text-3xl sm:text-4xl mb-5">
              Les anciens se retrouvent, la table est prête
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              École, promotions concernées, nombre d'inscrits : demandez un devis au nom de
              l'association, ou réservez une table pour venir voir la salle avec le bureau.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(ALUMNI_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-button bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
              >
                Demander un devis alumni
              </a>
              <a
                href={SITE.bookingPath}
                className="premium-button border border-primary/50 text-primary px-8 py-4"
              >
                Réserver une table
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
