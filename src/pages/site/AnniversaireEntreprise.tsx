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
import cocktail from "@/assets/site/event-soiree.jpg";

const ANNIVERSAIRE_MESSAGE =
  "Bonjour Prince Palace, je souhaite organiser l'anniversaire de notre société. Date envisagée : ... / Effectif : ... / Nombre d'anciens salariés invités : ... / Prise de parole prévue : oui ou non";

const arbitrages = [
  {
    title: "1. La liste des anciens, et la façon de les joindre",
    text: "Inviter ceux qui sont partis est ce qui donne sa valeur à la soirée, et c'est aussi le point le plus délicat : des coordonnées personnelles ne se réutilisent pas sans base légale, et un départ conflictuel rend l'invitation risquée. Le plus sûr est de passer par les managers plutôt que par le fichier RH, en comptant environ un ancien pour trois présents.",
  },
  {
    title: "2. La frise chronologique, limitée à huit repères",
    text: "Une frise de trente dates ne se lit pas debout. Huit repères au maximum — le premier local, un produit, une ouverture, un rachat, une année difficile — imprimés en grand et affichés sur le trajet du vestiaire au bar, là où tout le monde passe sans qu'on le lui demande.",
  },
  {
    title: "3. La photo par année d'embauche",
    text: "C'est le seul dispositif qui fait réellement parler deux générations : on appelle les promotions une par une, dans l'ordre, et chacune pose trente secondes. Les plus anciens restent sur place et sont rejoints progressivement, si bien que la dernière image réunit toute la maison. Prévoir un photographe, pas un téléphone.",
  },
  {
    title: "4. Une seule prise de parole, huit minutes, par le plus ancien",
    text: "Trois discours d'ouverture transforment une fête en réunion. Un seul orateur, choisi pour son ancienneté et non pour son titre, huit minutes, avec une consigne claire : raconter deux anecdotes datées plutôt que féliciter l'entreprise. Le dirigeant conclut en deux phrases, pas en dix.",
  },
];

const creneaux = [
  "18h30 — arrivée et vestiaire, la frise affichée sur le trajet vers le bar",
  "19h15 — passage à table, avec un plan qui mélange les années d'embauche plutôt que les services",
  "20h — le mot d'ouverture de huit minutes, glissé pendant que le service est à l'arrêt entre deux plats",
  "20h45 — appel des promotions pour la photo, avant que le dessert ne disperse les tablées",
  "21h30 — gâteau et toast, verres servis à table pour éviter la cohue au bar",
  "minuit — DJ et piste à partir de minuit du jeudi au dimanche, fermeture à minuit du lundi au mercredi",
];

const formats = [
  {
    title: "Vingt à quarante : un espace réservé, debout puis assis",
    text: "Sous la cinquantaine, la frise et les albums suffisent à occuper l'arrivée. Un espace réservé dans la salle, apéritif debout puis dîner à table, évite de payer une privatisation dont personne ne profiterait à cet effectif.",
  },
  {
    title: "Cinquante à cent cinquante : privatisation partielle et mur photo",
    text: "À partir de cinquante invités, la photo par promotion a besoin d'un point fixe : un mur dégagé, un éclairage suffisant, un micro à main. Une partie du lieu se privatise, le reste continue de vivre, ce qui donne aux invités la sensation d'être dans un restaurant et non dans une salle louée.",
  },
  {
    title: "Cent cinquante à cinq cents : le lieu entier, organisé par zones",
    text: "En privatisation totale, la difficulté n'est plus la place mais la circulation. Zone d'accueil avec la frise, zone de dîner, zone debout pour l'après-dessert, et un seul point de passage pour les photos afin que la file n'engorge pas le bar.",
  },
];

const postes = [
  "L'impression grand format de la frise et des photos anciennes, à produire deux semaines avant",
  "Le photographe, présent de l'apéritif jusqu'à l'image de groupe finale",
  "Le gâteau d'anniversaire, souvent apporté de l'extérieur : à déclarer à la réservation",
  "Les bouteilles ouvertes pour le toast, à caler sur le nombre d'interventions",
  "Le prolongement en club après minuit, possible du jeudi au dimanche",
];

const faq = [
  {
    q: "Peut-on fêter l'anniversaire d'une entreprise au Prince Palace ?",
    a: "Oui. Le lieu reçoit les anniversaires de société comme n'importe quel événement d'entreprise : espace réservé dès une vingtaine de personnes, privatisation partielle au-delà de cinquante, et jusqu'à cinq cents invités en privatisation totale. Rien n'est préinstallé pour une frise ou un rétroprojecteur : ces éléments s'ajoutent au devis et se cadrent à la réservation.",
  },
  {
    q: "Combien d'invités prévoir pour les cinq, dix ou vingt ans de la société ?",
    a: "Le format le plus fréquent réunit entre cinquante et cent cinquante personnes, ce qui permet d'inviter les anciens sans transformer la soirée en convention. En dessous de quarante, un espace réservé suffit ; au-delà de cent cinquante, la privatisation totale devient plus confortable pour la photo de groupe et la circulation entre les zones.",
  },
  {
    q: "Faut-il inviter les anciens salariés ?",
    a: "C'est ce qui distingue un anniversaire d'une soirée d'entreprise ordinaire, mais cela demande un cadre : l'accord des managers concernés, une base légale pour recontacter des coordonnées personnelles, et un tri des départs conflictuels. En pratique, compter un ancien pour trois présents donne un bon équilibre.",
  },
  {
    q: "À quelle heure commencer une soirée anniversaire d'entreprise ?",
    a: "L'établissement accueille les groupes dès 17h, mais une soirée de ce type démarre plutôt vers 18h30 ou 19h, le temps que les équipes quittent le bureau. Prévoir la prise de parole et la photo avant le dessert : après, les tablées se dispersent et l'image de groupe devient difficile à organiser.",
  },
  {
    q: "Peut-on prolonger la soirée après minuit ?",
    a: "Du jeudi au dimanche, le DJ prend le relais à minuit et la salle reste ouverte jusqu'à 5h du matin, sans changement de lieu. Du lundi au mercredi, la soirée s'achève à minuit : le jour choisi détermine donc la fin de soirée, à arbitrer dès la fixation de la date.",
  },
  {
    q: "Peut-on apporter son gâteau d'anniversaire ?",
    a: "Oui, c'est courant pour ce type de soirée, à condition de le signaler à la réservation afin que le service prévoie le moment, les assiettes et le stockage au froid. Le gâteau se sert en général après la photo de groupe, quand tout le monde est encore debout autour des tables.",
  },
];

export default function AnniversaireEntreprise() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Anniversaire d'entreprise au restaurant : fêter les N ans de la société",
      description:
        "Organiser l'anniversaire d'une société à Paris 8 : frise chronologique, invitation des anciens salariés, photo par promotion, déroulé et formats de 20 à 500 invités.",
      author: { "@type": "Organization", name: "Prince Palace" },
      publisher: { "@type": "Organization", name: "Prince Palace" },
      mainEntityOfPage:
        "https://restaurantchampselysees.fr/anniversaire-entreprise-restaurant-paris",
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
        title="Anniversaire d'entreprise à Paris 8 | Prince Palace"
        description="Fêter les 5, 10 ou 20 ans de votre société à Paris 8 : frise chronologique, anciens salariés, photo par promotion et déroulé de 18h30 à minuit."
        path="/anniversaire-entreprise-restaurant-paris"
        jsonLd={jsonLd}
      />

      <HeroSection
        image={hero}
        alt="Planche à partager posée sur une table du Prince Palace pour un dîner d'anniversaire d'entreprise aux Champs-Élysées"
        priority
      >
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.35em] text-primary text-xs sm:text-sm mb-5">
            Anniversaire de société
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Anniversaire d'entreprise : la soirée où les anciens reviennent
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
            Les dix ans d'une société ne se jugent pas au nombre de présents, mais au nombre de
            conversations entre quelqu'un embauché il y a douze ans et quelqu'un arrivé au dernier
            trimestre. Tout se prépare à partir de ce qui existe déjà : des dates, des photos, des
            noms.
          </p>
          <a
            href={whatsappLink(ANNIVERSAIRE_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-button inline-block bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
          >
            Demander un devis anniversaire
          </a>
        </div>
      </HeroSection>

      <article className="container py-20 sm:py-28 max-w-3xl">
        <Reveal>
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Une soirée d'entreprise ordinaire récompense l'année ; un anniversaire rouvre le passé
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Les autres rendez-vous d'entreprise regardent devant : le bilan, les objectifs, les
            équipes à féliciter. Un anniversaire fait l'inverse, il ramène dans la salle ce que la
            maison a oublié qu'elle avait fait — un premier local trop petit, une année où tout a
            failli s'arrêter, une équipe qui n'existe plus sous ce nom.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            La matière première d'une telle soirée n'est donc pas le menu, mais la mémoire. Quand
            elle manque, on obtient un dîner correct où les tables restent assises. Quand elle est
            là, les convives se lèvent d'eux-mêmes pour aller regarder les photos, et le service
            s'adapte à des gens qui ne sont plus à leur place.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Quatre arbitrages à trancher avant de bloquer la date
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Aucun ne concerne le repas, et tous se règlent en amont, avec des interlocuteurs
            différents.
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
            Le déroulé d'une soirée qui tient jusqu'à minuit
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Le lieu reçoit les groupes à partir de 17h, ce qui laisse de la marge. Un anniversaire
            de société démarre pourtant plus tard, après la journée de travail : le minutage
            ci-dessous se décale d'une heure selon le jour retenu.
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
            alt="Cocktail servi dans un verre ballon à la main pendant le toast d'un anniversaire d'entreprise au Prince Palace"
            width={1600}
            height={1200}
            loading="lazy"
            className="rounded-2xl w-full object-cover aspect-[4/3] border border-primary/20"
          />
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois volumes, trois mises en scène
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Le format se choisit à partir du nombre, mais aussi de la part d'anciens dans la salle :
            plus ils sont nombreux, plus il faut d'espace debout, faute de quoi les retrouvailles se
            font à voix basse entre deux voisins de table.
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
            Ce que la partie mémoire ajoute au devis
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Cinq postes s'ajoutent à un dîner du même effectif, et se chiffrent séparément pour
            éviter les surprises.
          </p>
          <ul className="space-y-3">
            {postes.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Préparer la réservation, et la suite de l'histoire
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Quatre informations suffisent pour un devis juste du premier coup : la date, l'effectif
            en distinguant présents et anciens, le nombre de documents à afficher et la durée réelle
            de la soirée. Le menu se cale ensuite, une fois le volume arrêté.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Pour un rendez-vous annuel plus classique, la page sur la{" "}
            <Link to="/soiree-entreprise-paris" className="text-primary hover:underline">
              soirée d'entreprise
            </Link>{" "}
            couvre le format standard, tandis que le{" "}
            <Link to="/diner-fin-annee-entreprise-paris" className="text-primary hover:underline">
              dîner de fin d'année
            </Link>{" "}
            traite la période de novembre et décembre. Un départ à célébrer dans la même soirée se
            prépare avec le{" "}
            <Link to="/pot-de-depart-entreprise-paris" className="text-primary hover:underline">
              pot de départ
            </Link>
            , et les volumes au-delà de deux cent cinquante personnes sont détaillés dans la{" "}
            <Link to="/privatisation-restaurant-paris" className="text-primary hover:underline">
              privatisation du restaurant
            </Link>
            . L'adresse : 76 avenue des Champs-Élysées et 59 rue de Ponthieu, 75008 Paris, entrée par
            la rue de Ponthieu après 22h. Réservations au {SITE.phone}.
          </p>
        </Reveal>
      </article>

      <section className="container py-20 sm:py-28 border-t border-primary/10">
        <Reveal className="max-w-2xl mb-14">
          <p className="uppercase tracking-[0.3em] text-primary text-xs mb-4">Questions fréquentes</p>
          <h2 className="font-playfair text-3xl sm:text-4xl">
            Anniversaire de société : vos questions
          </h2>
        </Reveal>
        <Reveal className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={i} value={`anniversaire-entreprise-${i}`} className="border-primary/15">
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
              Fêtons les années de votre maison
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Date, effectif, nombre d'anciens à retrouver : demandez un devis, ou réservez une
              table pour venir voir la salle avant de décider.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(ANNIVERSAIRE_MESSAGE)}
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
