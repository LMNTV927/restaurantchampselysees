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

const ASSO_MESSAGE =
  "Bonjour Prince Palace, notre association professionnelle prépare son dîner annuel. Structure concernée : ... / Date envisagée : ... / Nombre d'adhérents attendus : ... / Assemblée générale avant le repas : oui ou non / Format souhaité (assis, debout ou mixte) : ... / Devis au nom de l'association avec SIRET : oui ou non";

const arbitrages = [
  {
    title: "Tenir l'assemblée générale avant le repas, pas au milieu",
    text: "Une assemblée statutaire placée dans la même salle à 18h30, avant l'ouverture du bar et avant que les esprits ne se détendent, obtient un quorum qu'aucune séance convoquée après le dessert n'atteint. Les convocations partent une quinzaine de jours avant, ordre du jour et rapport financier joints.",
  },
  {
    title: "Le carton nominatif dit la spécialité, jamais l'enseigne",
    text: "Prénom, discipline et ville suffisent à engager une conversation ; ajouter le nom du cabinet change la salle en terrain de prospection. Les associations attachées à leur neutralité impriment elles-mêmes les cartons à partir de la liste des inscrits.",
  },
  {
    title: "Deux confrères du même cabinet ne partagent pas la tablée",
    text: "Un placement composé par le bureau, avec un administrateur par table pour lancer les présentations, vaut mieux qu'un placement libre qui reconstitue les groupes d'affinité. La règle tient en une ligne : au plus deux membres de la même discipline par table, et jamais deux associés du même cabinet.",
  },
  {
    title: "Trois montants écrits noir sur blanc sur le bulletin",
    text: "Adhérent à jour de cotisation, adhérent qui l'a laissé filer, invité ou conjoint : les trois tarifs figurent côte à côte sur le formulaire. La question de savoir qui règle — le membre, son cabinet ou l'association — se pose plus souvent dans une profession libérale que dans une entreprise.",
  },
];

const reperes = [
  {
    title: "Le mot du président : six minutes",
    text: "Exercice écoulé, ce que la cotisation a financé — permanence, formation, action collective —, date du prochain rendez-vous. Un chiffre par phrase, la salle n'en retient pas davantage.",
  },
  {
    title: "L'invité d'honneur : huit minutes",
    text: "Un magistrat, un universitaire, le président d'un ordre voisin : il parle de la profession et non de lui-même, sans écran ni notes interminables. Le bureau lui transmet une seule consigne, la durée.",
  },
  {
    title: "L'accueil des nouveaux membres : quatre minutes",
    text: "Les entrants de l'année sont nommés devant la salle puis rejoignent la table de leur parrain. C'est là que le réseau recrute vraiment : un inscrit isolé se sent membre ce soir-là, pas le jour où sa carte arrive.",
  },
];

const creneaux = [
  "18h30 — assemblée générale statutaire dans la salle, sièges en rangs, quorum compté",
  "19h30 — bar d'accueil, distribution des cartons et panneau des partenaires",
  "20h15 — passage à table sur un plan composé par le bureau",
  "20h45 — mot du président puis propos de l'invité d'honneur, dix-huit minutes en tout",
  "22h15 — dessert, accueil des entrants et parrainage, circulation libre entre les tables",
  "minuit — DJ du jeudi au dimanche ; extinction des feux du lundi au mercredi",
];

const formats = [
  {
    title: "Jusqu'à quarante membres : le dîner du bureau élargi",
    text: "Un espace réservé dès dix personnes suffit, avec une table longue ou deux tablées. La séance statutaire se tient dans le même volume, sans déménagement ni deuxième lieu à payer.",
  },
  {
    title: "Cinquante à cent cinquante inscrits : le dîner annuel ordinaire",
    text: "Une partie de la salle est privatisée. Les tables de dix s'organisent autour de l'administrateur qui mène la tablée, le bar reste accessible au dessert et les échanges se poursuivent par petits groupes.",
  },
  {
    title: "Cent cinquante à cinq cents convives : la réunion de fédération",
    text: "Le lieu entier, en dîner assis jusqu'à environ deux cent cinquante couverts, ou en formule debout pour une réunion de branche. Les ordres régionaux et les syndicats arrivent à ce volume quand plusieurs sections sont appelées le même soir.",
  },
];

const faq = [
  {
    q: "Une association professionnelle peut-elle tenir son assemblée générale puis dîner dans la même salle ?",
    a: "Oui. La salle accueille les groupes à partir de 17h : la séance statutaire s'y tient en début de soirée, sièges en rangs, puis le volume est dressé pour le repas. Un seul lieu, un seul devis, aucune navette entre deux adresses.",
  },
  {
    q: "Combien de convives une association professionnelle peut-elle réunir ?",
    a: "Un espace réservé existe dès dix personnes, une privatisation partielle de cinquante à cent cinquante convives, et jusqu'à cinq cents places debout dans l'établissement entier, soit environ deux cent cinquante couverts assis.",
  },
  {
    q: "Comment rester neutre quand un partenaire finance une partie du dîner ?",
    a: "Le partenariat est mentionné sur le programme et le panneau d'accueil, avec un temps de parole plafonné à quatre-vingt-dix secondes en début de soirée. Aucun logo n'est imposé sur les tables et le partenaire n'intervient pas entre les plats.",
  },
  {
    q: "Faut-il vraiment trois tarifs différents sur le bulletin d'inscription ?",
    a: "Oui, et les trois montants — adhérent à jour, cotisation non réglée, invité — doivent être écrits côte à côte. Le trésorier évite ainsi de réclamer des compléments une fois la soirée passée.",
  },
  {
    q: "Le cabinet d'un membre peut-il régler sa place et recevoir la facture ?",
    a: "Oui. Le devis est établi au nom de l'association ou du cabinet, avec le détail poste par poste du repas, des boissons et de l'espace ; chaque participant qui avance sa place obtient un reçu.",
  },
  {
    q: "Jusqu'à quelle heure la salle reste-t-elle disponible ?",
    a: "Du lundi au mercredi, l'établissement ferme à minuit. Du jeudi au dimanche, le DJ prend le relais à minuit et la soirée continue jusqu'à 5h du matin ; après 22h, l'entrée se fait par le 59 rue de Ponthieu.",
  },
];

export default function DinerAssociationProfessionnelle() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Dîner annuel d'une association professionnelle à Paris : la soirée des pairs",
      description:
        "Organiser le dîner annuel d'une association professionnelle à Paris 8 : assemblée générale avant le repas, tables brassées, neutralité des cartons, partenaires et tarifs.",
      author: { "@type": "Organization", name: "Prince Palace" },
      publisher: { "@type": "Organization", name: "Prince Palace" },
      mainEntityOfPage: "https://restaurantchampselysees.fr/diner-association-professionnelle-paris",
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
        title="Dîner association professionnelle Paris 8e | Prince Palace"
        description="Dîner annuel d'une association professionnelle à Paris 8 : assemblée générale avant le repas, tables brassées, cartons neutres et devis détaillé."
        path="/diner-association-professionnelle-paris"
        jsonLd={jsonLd}
      />

      <HeroSection
        image={hero}
        alt="Planche à partager et assiettes servies à table au Prince Palace, dîner annuel d'une association professionnelle à Paris"
        priority
      >
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.35em] text-primary text-xs sm:text-sm mb-5">
            Association professionnelle
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Dîner annuel d'une association professionnelle à Paris : la soirée des pairs
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
            Des confrères qui se croisent en réunion depuis dix ans sans jamais avoir partagé une
            table. Ce qui fait tenir ce dîner n'est pas le menu : c'est la séance statutaire placée
            avant, le carton sans enseigne et les tables composées par le bureau.
          </p>
          <a
            href={whatsappLink(ASSO_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-button inline-block bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
          >
            Demander un devis association
          </a>
        </div>
      </HeroSection>

      <article className="container py-20 sm:py-28 max-w-3xl">
        <Reveal>
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Personne n'est convoqué ici par un employeur
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Dans une association professionnelle, chaque convive a réglé sa place, ou son cabinet
            l'a réglée pour lui. Le dîner annuel réunit des gens qui exercent le même métier côte à
            côte et qui n'ont jamais eu le temps de se parler autrement qu'autour d'un dossier.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Les professions libérales, les ordres et les syndicats quittent rarement leur activité
            avant 19h. L'espace peut être investi dès 17h par le bureau qui installe ses panneaux et
            ses bulletins, mais l'arrivée des membres se situe plutôt entre 19h et 19h45 — un
            premier verre debout absorbe cet étalement.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Quatre points que le conseil d'administration tranche à l'avance
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Ces décisions se prennent en réunion de bureau, deux mois avant. Les régler la veille
            produit presque toujours une salle où chacun reste avec ses habitudes.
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
            Le partenaire qui finance n'occupe pas le micro
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Une association boucle rarement son dîner avec les cotisations seules : un cabinet de
            recrutement, une mutuelle, une banque ou un éditeur juridique prend en charge une part
            de la soirée. Le budget se lit alors en trois lignes — cotisations, inscriptions,
            partenariats — que le bureau justifie devant les membres à l'assemblée suivante.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            En échange, le partenaire obtient une mention sur le programme, un logo sur le panneau
            d'accueil et, au mieux, quatre-vingt-dix secondes en début de soirée, avant l'entrée
            des plats. Ce qu'il n'obtient pas : un discours interminable, un kakémono devant la
            scène, un feuillet posé sur chaque assiette. Des confrères repèrent au premier regard la
            différence entre un soutien et une opération commerciale.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois prises de parole, dix-huit minutes à tenir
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
            Le minutage d'une soirée de semaine
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Ce découpage vaut pour un mardi ou un mercredi ; un jeudi ouvre la seconde partie de la
            nuit.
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
            alt="Cocktail bleu servi dans un verre à pied, verre d'accueil du dîner annuel d'association au Prince Palace"
            width={1920}
            height={1080}
            loading="lazy"
            className="rounded-2xl w-full object-cover aspect-video border border-primary/20"
          />
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois dimensions de salle selon le nombre d'adhérents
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
            Qui facture qui, et la sortie par la rue de Ponthieu
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Une place réglée par un cabinet suppose une facture à son nom, SIRET et détail des
            postes inclus ; celui qui avance la somme pour le compte de l'association attend un
            reçu pour sa comptabilité. Dire dès le devis qui facture qui épargne au trésorier
            bénévole une série de relances en janvier.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Après 22h, l'entrée se fait par le 59 rue de Ponthieu, et les stations George V et
            Franklin D. Roosevelt desservent les deux portes : ce rappel a sa place dans le message
            envoyé aux inscrits la veille. Pour une structure qui se présente pour la première
            fois, la page de la{" "}
            <Link to="/soiree-lancement-association-paris" className="text-primary hover:underline">
              soirée de lancement d'association
            </Link>{" "}
            traite du cas inverse ; celle de la{" "}
            <Link to="/privatisation-restaurant-paris" className="text-primary hover:underline">
              privatisation du restaurant
            </Link>{" "}
            détaille les volumes et les espaces, et celle du{" "}
            <Link to="/diner-groupe-restaurant-paris" className="text-primary hover:underline">
              dîner de groupe
            </Link>{" "}
            l'assemblage des tables. Le Prince Palace se situe au 76 avenue des Champs-Élysées et au
            59 rue de Ponthieu, 75008 Paris — téléphone {SITE.phone}.
          </p>
        </Reveal>
      </article>

      <section className="container py-20 sm:py-28 border-t border-primary/10">
        <Reveal className="max-w-2xl mb-14">
          <p className="uppercase tracking-[0.3em] text-primary text-xs mb-4">Questions fréquentes</p>
          <h2 className="font-playfair text-3xl sm:text-4xl">
            Dîner d'association professionnelle : vos questions
          </h2>
        </Reveal>
        <Reveal className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={i} value={`asso-pro-${i}`} className="border-primary/15">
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
              La séance est réglée, la table reste à dresser
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Nombre d'adhérents attendus, date de l'assemblée, format du repas : demandez un devis
              au nom de l'association, ou venez voir la salle avec deux membres du bureau.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(ASSO_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-button bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
              >
                Demander un devis association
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
