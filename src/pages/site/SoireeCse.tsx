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
import assiettes from "@/assets/site/privatisation.jpg";

const CSE_MESSAGE =
  "Bonjour Prince Palace, je prépare la soirée de notre comité social et économique. Date envisagée : ... / Effectif estimé : ... / Devis à établir au nom du CSE : oui ou non / Présence d'ayants droit : oui ou non";

const arbitrages = [
  {
    title: "1. La date, qui se valide en réunion",
    text: "Un comité ne convoque pas, il propose : la date se choisit hors temps de travail et se valide en séance, ce qui ajoute en général deux semaines au calendrier d'une décision de direction. Éviter les veilles de pont et les soirs de clôture comptable évite les annulations de dernière minute.",
  },
  {
    title: "2. Le mode d'inscription, qui fixe l'effectif",
    text: "Une invitation par mail ne produit aucun chiffre fiable, et l'écart entre un premier devis et la réalité se compte souvent en cinquante couverts. Un formulaire avec date limite, liste d'attente et relance à sept jours donne un effectif crédible la semaine précédente.",
  },
  {
    title: "3. La part laissée à la charge du salarié",
    text: "Soirée entièrement prise en charge, participation symbolique ou gratuité réservée aux adhérents : les trois formules existent, et le choix pèse autant sur le budget que sur la fréquentation. Il se tranche avant d'arrêter le menu, jamais après.",
  },
  {
    title: "4. Les ayants droit et les enfants",
    text: "Conjoints, enfants, retraités de la maison : chaque catégorie ajoute des places et parfois un second menu. Le plus lisible est de retenir une règle unique, écrite noir sur blanc sur le formulaire d'inscription, plutôt que de traiter les demandes au cas par cas.",
  },
];

const devis = [
  "Le nom exact du comité et son SIRET, distincts de ceux de l'employeur : la facture ne sera pas réglée sur le même compte",
  "La séparation entre repas, boissons et prestations annexes, si le trésorier impute sur deux lignes budgétaires",
  "La mention du budget des activités sociales et culturelles, lorsque le comité la demande pour son compte rendu",
  "L'acompte, la date limite d'annulation et le nombre définitif de couverts, les trois points qui reviennent en séance",
  "Un contact unique côté lieu, joignable le soir même : un référent, pas un standard",
];

const creneaux = [
  "17h — ouverture du lieu, utile aux élus qui veulent arriver avant pour l'installation",
  "18h45 — accueil et vestiaire, l'heure où se joue la première impression entre collègues",
  "19h30 — passage à table, après un apéritif d'une heure qui absorbe les retards de transport",
  "20h30 — le mot du comité, trois minutes, avant la reprise du service et jamais entre deux plats",
  "22h — dessert puis libre circulation : le bar reste ouvert, la table n'est plus obligatoire",
  "minuit — bascule en club du jeudi au dimanche, fin de soirée à minuit du lundi au mercredi",
];

const formats = [
  {
    title: "Vingt à cinquante : un espace réservé dans la salle",
    text: "C'est le format le plus fréquent, et il ne justifie pas une privatisation. Un espace dédié suffit, avec un apéritif debout puis une grande table : à cet effectif, tout le monde se parle sans qu'on ait besoin d'organiser quoi que ce soit.",
  },
  {
    title: "Cinquante à cent cinquante : privatisation partielle et zone debout",
    text: "Au-delà de cinquante, le dîner assis complet devient long et le comité a intérêt à garder une zone debout pour l'après-repas. Une partie du lieu se privatise, le reste continue de vivre, ce qui évite l'effet salle louée que redoutent les élus.",
  },
  {
    title: "Cent cinquante à cinq cents : le lieu entier et un point d'accueil",
    text: "En privatisation totale, la difficulté n'est plus la place mais l'entrée : cinq cents personnes arrivant par vagues ont besoin d'un seul point de contrôle, d'un vestiaire fluide et d'un plan de salle affiché, sinon les élus passent la soirée à orienter les invités.",
  },
];

const faq = [
  {
    q: "Peut-on organiser une soirée CSE au Prince Palace ?",
    a: "Oui, l'établissement accueille les comités sociaux et économiques comme n'importe quel groupe : espace dédié dès dix personnes, privatisation partielle entre cinquante et cent cinquante, et jusqu'à cinq cents invités debout en privatisation totale du lieu.",
  },
  {
    q: "La facture peut-elle être établie au nom du comité ?",
    a: "Oui, et c'est même la règle la plus courante : le devis mentionne le nom du CSE et son SIRET, distincts de ceux de l'employeur, car le règlement vient du compte du comité et non de celui de la société. Le préciser dès la demande évite un devis à refaire.",
  },
  {
    q: "Combien de personnes faut-il prévoir pour une soirée de comité ?",
    a: "Le format médian se situe entre cinquante et cent cinquante personnes assises, avec une zone debout pour la fin de soirée. En dessous de cinquante, un espace réservé suffit ; au-delà de cent cinquante, la privatisation totale simplifie nettement l'accueil.",
  },
  {
    q: "Peut-on inviter les conjoints et les enfants ?",
    a: "Oui, à condition de le cadrer dès le formulaire d'inscription. Les conjoints se comptent comme des couverts à part entière ; pour les enfants, mieux vaut annoncer une règle unique, un menu dédié et un horaire de fin de soirée, plutôt que de gérer les demandes individuelles.",
  },
  {
    q: "À quelle heure commencer une soirée CSE ?",
    a: "Le lieu accueille les groupes dès 17h, mais une soirée de comité démarre rarement avant 18h30, le temps que les équipes terminent leur journée. La prise de parole des élus se place avant le dessert : après, les tables se vident et personne n'écoute plus.",
  },
  {
    q: "Peut-on prolonger la soirée après minuit ?",
    a: "Du jeudi au dimanche, le DJ prend le relais à minuit et la salle reste ouverte jusqu'à 5h du matin sans changer de lieu. Du lundi au mercredi, la soirée s'achève à minuit : le jour retenu en réunion détermine donc la fin de soirée.",
  },
];

export default function SoireeCse() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Soirée CSE à Paris : organiser l'événement du comité social et économique",
      description:
        "Organiser une soirée de comité social et économique à Paris 8 : budget des activités sociales et culturelles, devis au nom du CSE, inscriptions, formats de 20 à 500 personnes.",
      author: { "@type": "Organization", name: "Prince Palace" },
      publisher: { "@type": "Organization", name: "Prince Palace" },
      mainEntityOfPage: "https://restaurantchampselysees.fr/soiree-cse-restaurant-paris",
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
        title="Soirée CSE restaurant Paris 8 | Prince Palace"
        description="Soirée du comité social et économique à Paris 8 : budget ASC, devis établi au nom du CSE, inscriptions des salariés et formats de 20 à 500 personnes."
        path="/soiree-cse-restaurant-paris"
        jsonLd={jsonLd}
      />

      <HeroSection
        image={hero}
        alt="Planche de croque-monsieur découpés et salade servie pour un apéritif de groupe au Prince Palace, avenue des Champs-Élysées"
        priority
      >
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.35em] text-primary text-xs sm:text-sm mb-5">
            Comité social et économique
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Soirée CSE : le comité décide, la direction ne fait que valider
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
            Une soirée de comité ressemble à une soirée d'entreprise jusqu'au moment où l'on demande
            qui signe le devis. Trois choses changent alors : un budget voté en séance, des invités
            volontaires et non convoqués, une facture au nom du CSE.
          </p>
          <a
            href={whatsappLink(CSE_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-button inline-block bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
          >
            Demander un devis CSE
          </a>
        </div>
      </HeroSection>

      <article className="container py-20 sm:py-28 max-w-3xl">
        <Reveal>
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            La différence tient à qui décide, pas au menu
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Dans une soirée d'entreprise, celui qui paie décide et le nombre de couverts se règle en
            interne. Dans un comité, celui qui paie est un groupe d'élus qui a voté une enveloppe et
            devra en rendre compte : le brief arrive avec des contraintes qui ne concernent pas la
            cuisine.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Trois reviennent toujours : une ligne budgétaire arrêtée en réunion, une fréquentation
            qui dépend du volontariat, une facture qui n'est pas au nom de l'employeur. Les ignorer,
            c'est reprendre le projet deux ou trois fois avant de bloquer la date.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Quatre arbitrages qui appartiennent aux élus
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Aucun ne se règle avec le restaurant, et tous se prennent avant la réservation.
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
            Ce qu'un trésorier de comité attend sur le devis
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Un devis CSE est lu par un trésorier bénévole qui doit le rattacher à une ligne
            budgétaire et le justifier en séance. Cinq mentions lui évitent trois appels.
          </p>
          <ul className="space-y-3">
            {devis.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Un déroulé qui commence après le travail
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Le lieu reçoit les groupes dès 17h, mais un comité ne peut pas demander à ses salariés
            d'arriver avant la fin de journée. Le minutage ci-dessous se décale d'une heure selon le
            jour retenu en réunion.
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
            src={assiettes}
            alt="Quatre assiettes dressées vues du dessus sur une nappe blanche, entrées servies à table lors d'un dîner de comité au Prince Palace"
            width={1600}
            height={1200}
            loading="lazy"
            className="rounded-2xl w-full object-cover aspect-[4/3] border border-primary/20"
          />
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois formats selon l'effectif inscrit
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Le format se cale sur le nombre réellement inscrit, pas sur l'effectif de l'entreprise :
            l'écart entre les deux est le premier motif de devis rectifié.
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
            La fin de soirée, angle mort de beaucoup de soirées de comité
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Un comité n'a pas toujours de budget de transport, et les invités habitent rarement tous
            le 8e arrondissement. La fin de soirée se prépare donc comme le reste : une heure
            annoncée sur le carton, un point de rendez-vous pour les taxis, un message groupé envoyé
            vers 23h plutôt que découvert dans la rue.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Un détail pratique compte autant : après 22h, l'entrée se fait par le 59 rue de
            Ponthieu, et non par l'avenue des Champs-Élysées — à indiquer sur le formulaire, les
            retardataires d'un comité étant plus nombreux qu'ailleurs.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Cadrer le devis, puis varier la formule
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Quatre informations suffisent pour un devis juste du premier coup : la date arrêtée en
            séance, l'effectif attendu, le nom et le SIRET du comité, la présence éventuelle
            d'ayants droit. Le menu se cale ensuite.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Pour un rendez-vous plus formel, la page sur la{" "}
            <Link to="/soiree-entreprise-paris" className="text-primary hover:underline">
              soirée d'entreprise
            </Link>{" "}
            couvre le format standard, tandis que le{" "}
            <Link to="/cocktail-dinatoire-paris" className="text-primary hover:underline">
              cocktail dînatoire
            </Link>{" "}
            convient aux soirées debout à plan large. En fin d'année, la question se déplace vers
            l'
            <Link to="/arbre-de-noel-entreprise-paris" className="text-primary hover:underline">
              arbre de Noël
            </Link>{" "}
            et le{" "}
            <Link to="/diner-fin-annee-entreprise-paris" className="text-primary hover:underline">
              dîner de fin d'année
            </Link>
            . Les volumes au-delà de deux cent cinquante personnes sont détaillés dans la{" "}
            <Link to="/privatisation-restaurant-paris" className="text-primary hover:underline">
              privatisation du restaurant
            </Link>
            . L'adresse : 76 avenue des Champs-Élysées et 59 rue de Ponthieu, 75008 Paris.
            Réservations au {SITE.phone}.
          </p>
        </Reveal>
      </article>

      <section className="container py-20 sm:py-28 border-t border-primary/10">
        <Reveal className="max-w-2xl mb-14">
          <p className="uppercase tracking-[0.3em] text-primary text-xs mb-4">Questions fréquentes</p>
          <h2 className="font-playfair text-3xl sm:text-4xl">
            Soirée de comité : vos questions
          </h2>
        </Reveal>
        <Reveal className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={i} value={`soiree-cse-${i}`} className="border-primary/15">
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
              Un devis à présenter en séance
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Date, effectif, budget et nom du comité : demandez un devis établi au nom du CSE, ou
              réservez une table pour venir voir la salle avant la réunion.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(CSE_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-button bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
              >
                Demander un devis groupe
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
