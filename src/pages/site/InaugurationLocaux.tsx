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
import hero from "@/assets/site/detail-table.jpg";
import assiettes from "@/assets/site/privatisation.jpg";

const INAUGURATION_MESSAGE =
  "Bonjour Prince Palace, nous inaugurons nos nouveaux locaux et j'aimerais organiser le dîner ensuite. Date envisagée : ... / Nombre de convives pour la visite : ... / Nombre attendu pour le repas : ... / Format souhaité (assise ou cocktail) : ...";

const arbitrages = [
  {
    title: "L'heure de bascule, annoncée dès l'invitation",
    text: "Le verre de la visite ne s'éternise jamais : les gens arrivent du bureau, discutent, puis attendent implicitement le repas. Donner l'heure de départ pour le lieu de la soirée dans l'invitation évite que la salle reste à moitié vide pendant l'apéritif.",
  },
  {
    title: "Deux listes, deux comptages",
    text: "Les élus, le cabinet d'architecture et les voisins viennent au ruban sans forcément rester dîner ; à l'inverse, l'équipe de ménage et les manutentionnaires qui ont porté l'installation méritent la table. Le nombre de couverts se cale donc sur la liste du repas, pas sur celle des invitations générales.",
  },
  {
    title: "Le trajet en fin de journée",
    text: "Le lieu reçoit les groupes à partir de 17h et se rejoint par les métros George V ou Franklin D. Roosevelt. Un quart d'heure d'écart entre les deux temps suffit à la majorité des convives ; les plus chargés en arrivent plus tard, l'apéritif les accueille.",
  },
];

const discours = [
  {
    title: "Au pied de la plaque : deux minutes, factuelles",
    text: "Celui qui a trouvé les locaux, celui qui a signé le bail, la personne qui a suivi les travaux : trois noms, un merci, et le ruban se coupe. Un historique plus long appartient au dossier écrit, pas au palier d'un immeuble.",
  },
  {
    title: "À table : remercier ceux qu'on oublie",
    text: "Les déménageurs, les informaticiens qui ont rebranché trois cents postes en un week-end, la personne qui a tenu le planning pendant les travaux : voilà la matière du mot du soir. Personne n'a besoin d'entendre une seconde fois que la surface a doublé.",
  },
];

const creneaux = [
  "16h — ouverture de la visite dans les nouveaux locaux, par vagues de dix",
  "17h — plaque dévoilée, puis un verre tenu debout sur place",
  "18h — le verre se termine, les voitures partent en premier, le groupe suit",
  "18h45 — accueil dans l'espace réservé et apéritif servi",
  "19h30 — passage à table, après les retards du dernier quart d'heure",
  "21h — mot de la direction, entre le plat et le dessert",
  "22h — dessert, puis bar libre ; minuit en semaine, 5h du jeudi au dimanche",
];

const formats = [
  {
    title: "Moins de trente convives : la table unique",
    text: "Une inauguration de petite structure se termine autour d'une seule table, dans un espace dédié : chacun peut encore remercier nominativement le traiteur, l'artisan qui a monté les cloisons, le premier client venu.",
  },
  {
    title: "Cinquante à cent cinquante : une zone réservée et un espace debout",
    text: "Le repas se tient assis dans une partie de la salle tandis que la fin de soirée reste debout. C'est le format des cabinets et des sièges sociaux : une tablée de clients et une zone pour les équipes qui arrivent plus tard.",
  },
  {
    title: "Cent cinquante à cinq cents : le lieu entier et un sas d'accueil",
    text: "Quand tout le personnel est convié, l'entrée se joue en un seul point avec une liste classée par service, et le ruban confisqué dans l'après-midi laisse place à un cocktail puis à un dîner assis par tiers.",
  },
];

const faq = [
  {
    q: "Peut-on faire l'inauguration des locaux et le dîner au Prince Palace dans la même soirée ?",
    a: "Oui, c'est la formule la plus fréquente : la visite et la plaque se tiennent sur votre site en fin d'après-midi, puis les convives rejoignent le restaurant. Le lieu reçoit les groupes dès 17h et l'entrée se fait par le 76 avenue des Champs-Élysées, puis par le 59 rue de Ponthieu après 22h.",
  },
  {
    q: "Le restaurant peut-il organiser la partie cocktail sur place, dans nos bureaux ?",
    a: "Non : l'établissement n'est pas traiteur itinérant, et un plateau de bureaux n'a ni cuisine ni chambre froide pour recevoir un service. La visite se tient chez vous avec votre propre traiteur ou un traiteur que vous choisissez, et le restaurant prend le relais à partir de l'apéritif.",
  },
  {
    q: "Combien de convives le restaurant accueille-t-il ?",
    a: "Un espace réservé est possible dès dix personnes, une privatisation partielle entre cinquante et cent cinquante invités, et le lieu entier jusqu'à cinq cents personnes debout, soit environ deux cent cinquante assises.",
  },
  {
    q: "Quel créneau choisir pour que personne ne soit pressé par le retour ?",
    a: "Le jeudi, le vendredi ou le samedi laisse la soirée ouverte : le DJ prend le relais à minuit et le service va jusqu'à 5h du matin. Du lundi au mercredi, la fermeture est à minuit, ce qui suffit pour une inauguration de semaine mais raccourcit nettement la fin de soirée.",
  },
  {
    q: "Faut-il un temps de transport entre les locaux et le restaurant ?",
    a: "Le plus simple est de choisir des locaux dans le 8e ou à proximité : entre les deux, le trajet se fait à pied ou en une station de métro, George V ou Franklin D. Roosevelt. Pour des bureaux plus éloignés, un coach peut être commandé ; le stationnement public autour des Champs-Élysées reste la voie la plus rapide.",
  },
  {
    q: "Quel délai prévoir pour réserver un jeudi ou un samedi ?",
    a: "Un jeudi soir se réserve deux à trois semaines à l'avance ; un samedi se comptabilise plutôt en semaines pleines, surtout en mai, juin et novembre-décembre, périodes de déménagements. Fixer la date du ruban avant de signer le bail avec le propriétaire n'est pas rare.",
  },
];

export default function InaugurationLocaux() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Inauguration de nouveaux locaux : la visite sur place, le dîner d'entreprise au restaurant",
      description:
        "Organiser l'inauguration de nouveaux locaux à Paris 8 : la visite sur place, la bascule vers le restaurant, les discours, le déroulé et les formats de 10 à 500 convives.",
      author: { "@type": "Organization", name: "Prince Palace" },
      publisher: { "@type": "Organization", name: "Prince Palace" },
      mainEntityOfPage: "https://restaurantchampselysees.fr/inauguration-locaux-entreprise-paris",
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
        title="Inauguration de locaux à Paris 8e | Prince Palace"
        description="Inauguration de nouveaux locaux puis dîner au restaurant à Paris 8 : visite sur place, bascule vers les Champs-Élysées, discours et formats de 10 à 500."
        path="/inauguration-locaux-entreprise-paris"
        jsonLd={jsonLd}
      />

      <HeroSection
        image={hero}
        alt="Assiette dressée servie à table sur une banquette du Prince Palace, dîner suivant l'inauguration de nouveaux locaux"
        priority
      >
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.35em] text-primary text-xs sm:text-sm mb-5">
            Inauguration de locaux
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Inauguration de nouveaux locaux : le ruban sur place, le dîner à table
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
            Couper une plaque dans un open space se fait très bien debout, en fin d'après-midi.
            Servir un dîner assis à cent cinquante personnes dans le même open space, non. La soirée
            se joue donc en deux temps, et c'est la bascule de l'un à l'autre qui se prépare.
          </p>
          <a
            href={whatsappLink(INAUGURATION_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-button inline-block bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
          >
            Demander un devis inauguration
          </a>
        </div>
      </HeroSection>

      <article className="container py-20 sm:py-28 max-w-3xl">
        <Reveal>
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            La visite se tient chez vous, le repas ici
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Un déménagement se fête là où il a eu lieu : près de la plaque, dans les bureaux neufs,
            au milieu des cartons encore ouverts. Mais un plateau de bureaux n'a pas de cuisine, pas
            de chambre froide, une charge au sol limitée et une assurance qui ne couvre pas une
            soirée : le repas assis ne peut pas s'y tenir.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Les deux moments s'enchaînent donc. La visite guidée, le mot de la direction et le verre
            debout occupent la fin d'après-midi sur votre site ; puis le groupe rejoint les
            Champs-Élysées pour l'apéritif, le dîner et la suite. Ce qui se prépare, ce n'est pas la
            décoration du palier : c'est l'heure de la bascule et le nombre exact de couverts.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois arbitrages avant d'envoyer les invitations
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Une inauguration ratée l'est rarement à cause du buffet : elle l'est parce que la moitié
            des invités ne sait pas où elle dînera.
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
            Le discours de la visite ne se répète pas au dîner
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Deux lieux, deux prises de parole, deux registres. Sur place, le moment est court et
            ancré dans le bâtiment ; à table, il devient un remerciement.
          </p>
          <div className="space-y-8">
            {discours.map((item) => (
              <div key={item.title}>
                <h3 className="font-playfair text-xl mb-2 text-primary">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Un déroulé qui tient debout, de la plaque au dessert
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Le lieu reçoit les groupes dès 17h, ce qui laisse de la marge à la visite. Le minutage
            ci-dessous vaut pour une inauguration de semaine ; en jeudi, la fin de soirée s'allonge.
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
            alt="Quatre entrées dressées sur une nappe blanche — tomates et burrata, betterave, tartare et saumon — servies pour le dîner d'inauguration au Prince Palace"
            width={1600}
            height={1200}
            loading="lazy"
            className="rounded-2xl w-full object-cover aspect-[4/3] border border-primary/20"
          />
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois formats selon la taille de l'équipe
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
            Deux budgets, deux interlocuteurs
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Sur le site, la dépense reste à votre main : traiteur et mobilier pour le verre debout,
            nettoyage après la visite, autorisation de l'assemblée de copropriété si l'immeuble en
            demande une. Rien de tout cela n'entre dans la note du restaurant.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            De notre côté, un seul interlocuteur et un prix par convive, boissons et espace
            compris, ajustable jusqu'à quelques jours de la date. Séparer les deux devis dès le
            départ évite la ligne « divers » que personne ne sait justifier en fin d'exercice.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            La fin de soirée et les absents du ruban
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Tout le personnel n'a pas pu quitter le bureau à 16h : ceux qui tenaient l'accueil et la
            permanence arrivent vers 20h30, en pleine assise. Prévoir deux tables libres de dix
            couverts, sans les déranger, leur permet de dîner sans avoir à se justifier.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Pour une inauguration qui se prolonge en grande réception, la page de la{" "}
            <Link to="/privatisation-restaurant-paris" className="text-primary hover:underline">
              privatisation du restaurant
            </Link>{" "}
            précise les volumes au-delà de deux cent cinquante convives ; celle du{" "}
            <Link to="/cocktail-dinatoire-paris" className="text-primary hover:underline">
              cocktail dînatoire
            </Link>{" "}
            détaille la formule debout, et le{" "}
            <Link to="/soiree-entreprise-paris" className="text-primary hover:underline">
              déroulé de la soirée d'entreprise
            </Link>{" "}
            couvre les autres moments de l'année. Le lieu : 76 avenue des Champs-Élysées et 59 rue
            de Ponthieu, 75008 Paris ; réservations au {SITE.phone}.
          </p>
        </Reveal>
      </article>

      <section className="container py-20 sm:py-28 border-t border-primary/10">
        <Reveal className="max-w-2xl mb-14">
          <p className="uppercase tracking-[0.3em] text-primary text-xs mb-4">Questions fréquentes</p>
          <h2 className="font-playfair text-3xl sm:text-4xl">
            Inauguration de locaux : vos questions
          </h2>
        </Reveal>
        <Reveal className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={i} value={`inauguration-${i}`} className="border-primary/15">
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
              Le ruban coupé, la table prête
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Date de l'inauguration, nombre de convives pour la visite et pour le repas : demandez
              un devis, ou venez voir la salle avant d'arrêter la date.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(INAUGURATION_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-button bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
              >
                Demander un devis inauguration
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
