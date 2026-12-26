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

const VOEUX_MESSAGE =
  "Bonjour Prince Palace, notre entreprise organise son dîner des vœux en janvier. Société / CSE : ... / Date envisagée : ... / Nombre de convives : ... / Format souhaité (cocktail, assis ou mixte) : ... / Nombre de prises de parole : ...";

const arbitrages = [
  {
    title: "Une date dans la deuxième quinzaine de janvier",
    text: "La première semaine de janvier se disperse entre retours de congés décalés et dossiers laissés en suspens avant les fêtes. Viser un mardi ou un jeudi à partir du 12 laisse à chacun le temps de reprendre son poste, et la salle est pleine.",
  },
  {
    title: "Attendre la clôture pour annoncer les chiffres",
    text: "En décembre, un bilan se récite toujours au conditionnel. En janvier, les comptes de l'exercice précédent sont arrêtés : le mot d'ouverture peut citer un chiffre exact, un seul, et l'objectif fixé pour les douze mois qui viennent.",
  },
  {
    title: "Une voix ou trois, jamais davantage",
    text: "Un dirigeant seul pendant huit minutes, ou un trio de quatre minutes — la direction, quelqu'un d'un métier que l'on n'entend jamais, un arrivé de l'année. Au-delà de trois prises de parole, les tables reprennent leurs conversations avant la fin.",
  },
  {
    title: "Ne pas confondre vœux aux équipes et vœux aux clients",
    text: "Les deux publics ne partagent ni le même ton ni les mêmes chiffres. Une soirée adressée aux clients se prépare avec ses propres règles de plan de table et de prise de parole ; les réunir dans une même salle brouille le message.",
  },
];

const reperes = [
  {
    title: "Le mot de la direction : six minutes, deux chiffres",
    text: "Un chiffre pour l'année écoulée, un pour l'objectif de l'année. Trois phrases sur ce qui a été difficile, une sur la manière dont les équipes ont tenu, et l'annonce s'arrête là — le micro redescend.",
  },
  {
    title: "La voix du terrain : trois minutes",
    text: "Un responsable d'équipe, un chef de projet ou quelqu'un du support, choisi parce que son métier ne monte jamais sur scène. Il raconte un dossier précis de l'année passée ; ce sont les minutes que toute la salle écoute.",
  },
  {
    title: "Le toast : une phrase, debout",
    text: "Pas un second discours. Le verre est déjà servi, quelqu'un se lève, dit deux phrases, tout le monde boit. Placé après le dessert, ce toast ferme la partie officielle et ouvre la soirée.",
  },
];

const creneaux = [
  "17h — l'équipe technique installe le micro et l'écran avant l'arrivée des premiers invités",
  "18h30 — ouverture de l'accueil, un verre debout pour absorber les arrivées échelonnées",
  "19h15 — mot de la direction puis voix du terrain, dix minutes en tout, avant le service",
  "19h45 — passage aux tables, plan de table brassé arrêté une semaine plus tôt",
  "21h45 — toast debout, photo de l'année, puis dessert et café",
  "minuit — fermeture du lundi au mercredi ; du jeudi au dimanche, le DJ poursuit jusqu'à 5h",
];

const formats = [
  {
    title: "Moins de quarante convives : une grande tablée",
    text: "Un espace réservé existe dès dix personnes. À ce volume, tout le monde s'entend sans micro : le mot de la direction se fait debout entre deux plats et la soirée tient dans une seule tablée.",
  },
  {
    title: "Cinquante à cent cinquante : une partie de la salle",
    text: "La privatisation partielle laisse un espace debout pour l'accueil et les retardataires de dernière minute, sans déranger le service des tables voisines.",
  },
  {
    title: "Cent cinquante à cinq cents : l'établissement entier",
    text: "Quand plusieurs sites ou plusieurs étages sont convoqués, le lieu se déroule en entier : environ deux cent cinquante couverts assis et jusqu'à cinq cents personnes pour le verre d'ouverture.",
  },
];

const faq = [
  {
    q: "Quand organiser le dîner des vœux d'une entreprise ?",
    a: "En janvier, une fois l'exercice précédent clos et les budgets de l'année votés. La deuxième quinzaine évite les retours de congés étalés ; un mardi ou un jeudi soir remplit mieux la salle qu'un lundi.",
  },
  {
    q: "Comment se déroule une soirée de vœux au Prince Palace ?",
    a: "L'établissement reçoit les groupes dès 17h pour l'installation technique, les arrivées s'échelonnent jusqu'à 19h15, les prises de parole se tiennent avant le service, puis le dîner assis se poursuit jusqu'à minuit.",
  },
  {
    q: "Quel format de prise de parole choisir ?",
    a: "Une intervention unique de six à huit minutes, ou trois voix de trois à quatre minutes : direction, métier du terrain, arrivée de l'année. Au-delà de trois interventions, la salle cesse d'écouter.",
  },
  {
    q: "Combien de convives peuvent être réunis pour les vœux ?",
    a: "Un espace réservé dès dix personnes, une privatisation partielle de cinquante à cent cinquante convives, et jusqu'à cinq cents places debout dans tout l'établissement, soit environ deux cent cinquante couverts assis.",
  },
  {
    q: "Le devis peut-il être établi au nom du CSE ?",
    a: "Oui. La facture peut être adressée à la société, au comité social et économique avec son propre SIRET, ou à une association. Le détail poste par poste du repas, des boissons et de l'espace sert de justificatif comptable.",
  },
  {
    q: "La soirée peut-elle se prolonger après le dîner ?",
    a: "Du lundi au mercredi, l'établissement ferme à minuit. Du jeudi au dimanche, un DJ prend le relais à minuit et la nuit continue jusqu'à 5h. Après 22h, l'entrée se fait par le 59 rue de Ponthieu.",
  },
];

export default function DinerVoeuxEntreprise() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Dîner des vœux d'entreprise : le rendez-vous de janvier",
      description:
        "Dîner des vœux d'entreprise en janvier à Paris 8 : chiffres de l'année clos, format de parole, déroulé de 18h30 à minuit et devis société ou CSE.",
      author: { "@type": "Organization", name: "Prince Palace" },
      publisher: { "@type": "Organization", name: "Prince Palace" },
      mainEntityOfPage: "https://restaurantchampselysees.fr/diner-voeux-entreprise-paris",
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
        title="Dîner des vœux d'entreprise à Paris 8 | Prince Palace"
        description="Dîner des vœux d'entreprise en janvier à Paris 8 : chiffres de l'année clos, format de parole, déroulé de 18h30 à minuit et devis société ou CSE."
        path="/diner-voeux-entreprise-paris"
        jsonLd={jsonLd}
      />

      <HeroSection
        image={hero}
        alt="Planche à partager et assiettes servies à table au Prince Palace, dîner des vœux d'entreprise en janvier à Paris 8"
        priority
      >
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.35em] text-primary text-xs sm:text-sm mb-5">
            Vœux d'entreprise
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Dîner des vœux d'entreprise : le rendez-vous de janvier
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
            Quand l'exercice est clos et les budgets votés, la direction peut enfin dire les vrais
            chiffres. Ce que change une soirée de vœux fixée en janvier : le calendrier, la parole,
            le plan de table.
          </p>
          <a
            href={whatsappLink(VOEUX_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-button inline-block bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
          >
            Demander un devis vœux
          </a>
        </div>
      </HeroSection>

      <article className="container py-20 sm:py-28 max-w-3xl">
        <Reveal>
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Pourquoi janvier change tout dans un dîner des vœux
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Les vœux d'entreprise ne se prononcent pas avant les fêtes : en décembre les chiffres
            bougent encore, les budgets ne sont pas votés et tout ce qu'un dirigeant annonce reste
            provisoire. Fin janvier, l'exercice écoulé est arrêté, les objectifs de l'année sont
            connus de tous, et la soirée devient le premier vrai rendez-vous de l'année.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Le lieu reçoit les groupes dès 17h. Une équipe peut y installer le micro, projeter la
            photo de l'année écoulée et mettre en place le plan de table avant que les premiers
            invités ne franchissent la porte — un avantage rare début janvier, quand les salles
            privées sont prises d'assaut pour les galettes et les assemblées générales.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Quatre décisions à trancher avant d'envoyer les invitations
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Elles se prennent dès la première semaine de janvier, sur la base des chiffres clos. Les
            trancher à la dernière minute produit une soirée où l'on parle trop longtemps et où les
            tablées se forment par affinité.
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
            Dix minutes de parole, pas davantage
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Un dîner des vœux se juge à la qualité des minutes officielles, pas à leur longueur.
            Trois séquences courtes suffisent à condition que le micro fonctionne avant l'arrivée
            des convives et que la salle ait encore son verre d'accueil en main.
          </p>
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
            Le déroulé d'un jeudi de janvier
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Ce minutage vaut pour un mardi ou un jeudi ; à partir du jeudi justement, la fin de
            soirée ne ressemble plus à celle d'un début de semaine.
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
            alt="Cocktail bleu servi dans un verre à pied, verre d'accueil du dîner des vœux d'entreprise au Prince Palace"
            width={1920}
            height={1080}
            loading="lazy"
            className="rounded-2xl w-full object-cover aspect-video border border-primary/20"
          />
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois volumes de salle pour une soirée de vœux
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Le nombre de convives décide du format de la parole autant que du menu : au-delà de
            cinquante personnes, un micro à main et un écran deviennent nécessaires.
          </p>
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
            Devis, accès et différence avec les autres soirées de début d'année
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Le devis est établi au nom de la société, du comité social et économique ou d'une
            association partenaire, avec le détail poste par poste du repas, des boissons et de
            l'espace. L'adresse compte deux entrées — 76 avenue des Champs-Élysées et 59 rue de
            Ponthieu, 75008 Paris — et après 22h la seconde seule reste ouverte ; les stations
            George V et Franklin D. Roosevelt desservent les deux. Réservation en ligne par créneaux
            de trente minutes entre 17h et 5h, ou par téléphone au {SITE.phone}.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Un dîner de fin d'année se tient en novembre ou décembre, avec le bilan de l'année en
            cours : il est décrit sur la page du{" "}
            <Link to="/diner-fin-annee-entreprise-paris" className="text-primary hover:underline">
              dîner de fin d'année en entreprise
            </Link>
            . Les vœux adressés aux clients relèvent d'un autre exercice, celui de la{" "}
            <Link to="/soiree-remerciement-clients-paris" className="text-primary hover:underline">
              soirée de remerciement clients
            </Link>
            , et une soirée portée par les élus du personnel suit ses propres règles, décrites avec
            la{" "}
            <Link to="/soiree-cse-restaurant-paris" className="text-primary hover:underline">
              soirée CSE
            </Link>
            . Pour les volumes et les espaces disponibles, voyez la{" "}
            <Link to="/privatisation-restaurant-paris" className="text-primary hover:underline">
              privatisation du restaurant
            </Link>
            .
          </p>
        </Reveal>
      </article>

      <section className="container py-20 sm:py-28 border-t border-primary/10">
        <Reveal className="max-w-2xl mb-14">
          <p className="uppercase tracking-[0.3em] text-primary text-xs mb-4">Questions fréquentes</p>
          <h2 className="font-playfair text-3xl sm:text-4xl">Vœux d'entreprise : vos questions</h2>
        </Reveal>
        <Reveal className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={i} value={`voeux-${i}`} className="border-primary/15">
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
              Les chiffres sont clos, reste à fixer la date
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Effectif, format de parole, date de janvier : demandez un devis au nom de la société ou
              du CSE, ou venez visiter l'espace avant les invitations.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(VOEUX_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-button bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
              >
                Demander un devis vœux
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
