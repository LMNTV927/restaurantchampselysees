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
import hero from "@/assets/site/hero-lounge.jpg";
import planche from "@/assets/site/restaurant-table.jpg";

const PRIX_MESSAGE =
  "Bonjour Prince Palace, je souhaite organiser une soirée de remise de prix pour mon entreprise. Date envisagée : ... / Nombre de convives : ... / Nombre de lauréats à récompenser : ... / Format (cocktail debout ou dîner assis) : ...";

const regles = [
  {
    title: "1. Un prix par métier, pas un prix par personne",
    text: "Huit à douze catégories suffisent pour une salle de deux cents personnes : accueil, terrain, logistique, innovation, ancienneté. Multiplier les nominés par catégorie allonge la lecture sans rien ajouter — le public retient trois noms, jamais trente.",
  },
  {
    title: "2. Trente secondes par lauréat, photo comprise",
    text: "Montée, poignée de main, photographie, retour à sa place : c'est le temps qu'il faut pour que la salle ait le temps de réagir sans décrocher. Une remise qui dure une minute produit quarante minutes de silence sur une salle de deux cents personnes.",
  },
  {
    title: "3. Une seule prise de parole liminaire, deux minutes",
    text: "Un mot d'ouverture pour expliquer comment les lauréats ont été choisis, puis plus de discours entre les prix. Chaque commentaire ajouté entre deux catégories repousse le dessert et laisse la salle dans l'attente d'une assiette.",
  },
  {
    title: "4. Les mentions lues à l'écran, pas au micro",
    text: "Les noms, les équipes et les motifs défilent sur l'écran derrière la scène. L'animateur n'annonce que le lauréat : c'est ce qui divise par deux la durée de la cérémonie et laisse chacun maître de son temps.",
  },
];

const reperes = [
  "Une scène visible depuis toutes les tables : au-delà de vingt mètres, le fond de salle ne distingue que des silhouettes",
  "Un écran placé derrière le lauréat, nom et équipe lisibles — plus efficaces qu'un diplôme tendu à bout de bras",
  "Un micro à main plutôt qu'un micro-cravate, que personne ne pense à retirer en quittant la scène",
  "Une allée centrale dégagée : la montée vers la scène se voit autant que la remise elle-même",
  "Un point photo à côté de la scène, plutôt que des groupes constitués au milieu du service",
];

const formats = [
  {
    title: "Jusqu'à 60 convives : cocktail debout, remise sans table",
    text: "Le format le plus simple à tenir : les invités circulent, la scène se place en bout d'espace et la remise se glisse dans la soirée sans suspendre un repas. L'espace dédié se réserve dès dix personnes, ce qui laisse la cérémonie possible même pour une petite structure qui récompense cinq personnes.",
  },
  {
    title: "De 60 à 150 : dîner assis, scène en bout de salle",
    text: "C'est le format où la remise doit être calée dans le service. Une salle privatisée en partie permet d'installer une scène visible de toutes les tables sans que le reste de l'établissement s'arrête. Les prix se remettent alors entre deux plats, jamais pendant.",
  },
  {
    title: "De 150 à 500 : la cérémonie prend l'allure d'un gala",
    text: "Au-delà de cent cinquante convives, la salle est privatisée en totalité et la remise devient un spectacle : lumières, écran large, musique d'entrée par catégorie. Assis, le service plafonne autour de 250 couverts ; en cocktail debout, la même salle reçoit jusqu'à 500 personnes.",
  },
];

const creneaux = [
  "17h — accueil debout, palmarès affiché à l'entrée pour que chacun repère sa catégorie",
  "18h — passage à table et service de l'entrée",
  "19h15 — remise des prix entre le plat et le dessert, salle assise et attentive",
  "20h — point photo à côté de la scène pendant que les desserts sont dressés",
  "22h — fin du dîner ; du jeudi au dimanche la soirée se prolonge jusqu'à 5h",
];

const faq = [
  {
    q: "Combien de prix peut-on remettre au maximum dans une soirée ?",
    a: "L'expérience plaide pour douze catégories tout au plus, soit six à sept minutes de remise effective sur l'ensemble de la cérémonie. Au-delà, la salle cesse de suivre et le repas se refroidit. Si l'entreprise compte beaucoup de lauréats, mieux vaut remettre les distinctions secondaires en amont et n'en garder qu'une dizaine sur scène.",
  },
  {
    q: "Faut-il un animateur professionnel pour une remise de prix interne ?",
    a: "Sur moins de cent convives, un animateur maison suffit s'il tient le micro et connaît les noms. Un professionnel devient réellement utile à partir de cent cinquante personnes, ou lorsque les remises alternent avec des séquences de discours : il gère le rythme et les transitions techniques que personne ne veut surveiller en dînant.",
  },
  {
    q: "Peut-on prolonger la soirée après la remise ?",
    a: "Du jeudi au dimanche, l'établissement reçoit jusqu'à 5h du matin, avec une ambiance club et un DJ à partir de minuit. Du lundi au mercredi, la soirée s'arrête à minuit. Le jour choisi détermine donc si la remise est le point final ou la première partie d'une soirée dansante.",
  },
  {
    q: "Comment traiter les lauréats absents le soir de la cérémonie ?",
    a: "Le plus simple est de le dire à l'écran plutôt qu'au micro : une mention « absent » affichée pendant trois secondes évite au présentateur de meubler. Le trophée part ensuite par la poste interne, avec une photographie prise le lendemain dans les locaux : cela évite un trou de rythme en pleine remise.",
  },
  {
    q: "La remise peut-elle se tenir avant le dîner plutôt qu'entre les plats ?",
    a: "Oui, et c'est fréquent pour les effectifs importants : un accueil dès 17h avec la remise avant le passage à table permet de remercier les lauréats quand tout le monde est encore debout. En revanche la salle est plus dispersée, ce qui demande un rappel sonore net et un minuteur visible pour tenir l'horaire du service.",
  },
];

export default function SoireeRemiseDePrix() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Remise de prix interne : réussir la cérémonie d'une soirée d'entreprise",
      description:
        "Organiser une remise de prix en entreprise : nombre de catégories, place de la scène, moment de la remise dans le repas, formats de 60 à 500 convives, dès 17h à Paris 8e.",
      author: { "@type": "Organization", name: "Prince Palace" },
      publisher: { "@type": "Organization", name: "Prince Palace" },
      mainEntityOfPage:
        "https://restaurantchampselysees.fr/soiree-remise-de-prix-entreprise-paris",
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
        title="Remise de prix en entreprise à Paris 8e | Prince Palace"
        description="Réussir une remise de prix interne : catégories, scène, moment de la remise dans le repas, formats de 60 à 500 convives. Restaurant événementiel, dès 17h."
        path="/soiree-remise-de-prix-entreprise-paris"
        jsonLd={jsonLd}
      />

      <HeroSection
        image={hero}
        alt="Cocktail servi lors de l'accueil d'une soirée de remise de prix d'entreprise au Prince Palace, avenue des Champs-Élysées"
        priority
      >
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.35em] text-primary text-xs sm:text-sm mb-5">
            Cérémonie interne
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Remise de prix interne : la cérémonie se juge à ceux qui n'ont rien gagné<span className="sr-only"> — soirée d'entreprise à Paris</span>
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
            Un palmarès se lit en trois minutes sur un intranet. Une soirée de remise de prix, non :
            elle se joue sur le nombre de catégories, la place de la scène et l'instant où l'on
            interrompt le repas.
          </p>
          <a
            href={whatsappLink(PRIX_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-button inline-block bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
          >
            Demander un devis
          </a>
        </div>
      </HeroSection>

      <article className="container py-20 sm:py-28 max-w-3xl">
        <Reveal>
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Le souvenir d'une cérémonie ne tient pas au palmarès
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            La plupart des remises de prix internes sont préparées comme une réunion : on arrête la
            liste des lauréats, on imprime les diplômes, on retient une salle. Le soir venu, une
            partie de la salle regarde son téléphone pendant que défilent des catégories dont elle
            ignore jusqu'à l'existence.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Or ce n'est pas le nom des gagnants qui reste. Il circulera par courriel le lendemain
            matin, dans un tableau que personne n'ouvrira deux fois. Ce qui reste, c'est la soirée en
            elle-même : le bruit à l'annonce d'un prénom, la photo prise dans l'allée, le voisin de
            table qui découvre le métier d'un collègue d'un autre service.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Trois décisions déterminent cela, et aucune ne concerne le montant du budget : le nombre
            de prix remis, la position de la scène dans la salle, et le moment choisi pour couper le
            service.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Le nombre de catégories fixe la durée réelle de la soirée
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Vingt catégories à trois lauréats, c'est soixante montées sur scène. À trente secondes
            chacune, la cérémonie prend une demi-heure — pendant laquelle les assiettes attendent en
            cuisine.
          </p>
          <div className="space-y-8">
            {regles.map((r) => (
              <div key={r.title}>
                <h3 className="font-playfair text-xl mb-2 text-primary">{r.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            La scène se choisit avant le menu
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Une remise de prix ratée l'est souvent pour une raison technique : la moitié de la salle
            n'a rien vu. Cinq points se vérifient sur place, avant de signer.
          </p>
          <ul className="space-y-3 mb-8">
            {reperes.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
          <img
            src={planche}
            alt="Planche en bois de triangles de sandwich grillé, salade et fromage frais servie à table lors d'un dîner d'entreprise au Prince Palace"
            width={1200}
            height={900}
            loading="lazy"
            className="rounded-2xl w-full object-cover aspect-[4/3] border border-primary/20"
          />
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois formats selon l'effectif convié
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Le format ne se choisit pas au nombre total d'invités mais au nombre de personnes qui
            doivent voir la scène en même temps.
          </p>
          <div className="space-y-8">
            {formats.map((f) => (
              <div key={f.title}>
                <h3 className="font-playfair text-xl mb-2 text-primary">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Le minutage d'une soirée où l'on dîne quand même
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            La remise s'insère entre deux plats, jamais pendant : c'est la seule fenêtre où la salle
            est assise, servie, et disponible pour écouter.
          </p>
          <ul className="space-y-3 mb-8">
            {creneaux.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            Le point photo placé juste après la remise fait gagner le dessert : les lauréats posent
            pendant que les équipes dressent, et la salle ne subit pas vingt minutes d'attente entre
            le dernier prix et la dernière assiette.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Les trois informations qui évitent un aller-retour
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Un devis juste tient à peu de chose : la date, l'effectif, et le nombre de lauréats à
            faire monter sur scène. Le format s'en déduit — cocktail debout, dîner assis jusqu'à
            environ 250 couverts, privatisation totale jusqu'à 500 personnes. Précisez aussi le jour
            de la semaine : c'est lui qui décide si la soirée s'arrête à minuit ou se prolonge.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Pour préparer la suite, voyez la{" "}
            <Link to="/soiree-entreprise-paris" className="text-primary hover:underline">
              soirée d'entreprise
            </Link>
            , le{" "}
            <Link to="/diner-fin-annee-entreprise-paris" className="text-primary hover:underline">
              dîner de fin d'année
            </Link>{" "}
            si la remise s'y adosse, le{" "}
            <Link to="/gala-caritatif-entreprise-paris" className="text-primary hover:underline">
              gala caritatif
            </Link>{" "}
            pour un format plus solennel, la{" "}
            <Link to="/privatisation-restaurant-paris" className="text-primary hover:underline">
              privatisation de la salle
            </Link>{" "}
            et les{" "}
            <Link to="/evenementiel" className="text-primary hover:underline">
              formules événementielles
            </Link>
            . Renseignements au {SITE.phone} — 76 avenue des Champs-Élysées et 59 rue de Ponthieu,
            Paris 8e. Après 22h, l'entrée se fait par le 59 rue de Ponthieu.
          </p>
        </Reveal>
      </article>

      <section className="container py-20 sm:py-28 border-t border-primary/10">
        <Reveal className="max-w-2xl mb-14">
          <p className="uppercase tracking-[0.3em] text-primary text-xs mb-4">Questions fréquentes</p>
          <h2 className="font-playfair text-3xl sm:text-4xl">Préparer la cérémonie : vos questions</h2>
        </Reveal>
        <Reveal className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={i} value={`prix-faq-${i}`} className="border-primary/15">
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
              Fixez la date de la cérémonie
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Effectif, nombre de lauréats, format souhaité : demandez un devis pour la remise de
              prix, ou réservez directement pour un comité réduit.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(PRIX_MESSAGE)}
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
