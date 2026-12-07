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

const GARDEN_MESSAGE =
  "Bonjour Prince Palace, je souhaite organiser une garden-party d'entreprise. Date envisagée : ... / Nombre d'invités : ... / Format (debout ou assis) : ... / Heure d'arrivée souhaitée : ...";

const codes = [
  {
    title: "1. On arrive quand il fait encore jour",
    text: "En juin, le soleil se couche après 21h30 à Paris. Un groupe reçu à 17h dispose donc de quatre heures de lumière, exactement la fenêtre où les invités acceptent de rester debout un verre à la main. Commencer à 20h30 en juin donne une soirée de novembre avec des boissons d'été.",
  },
  {
    title: "2. Personne n'est assis, donc personne ne subit son voisin",
    text: "Une garden-party n'a pas de plan de table, et c'est sa vraie différence avec un dîner. Les petits groupes se forment et se défont au fil de la soirée ; deux services qui ne se parlent jamais se retrouvent au même bout de comptoir. Dès que des places sont assignées, cet effet disparaît.",
  },
  {
    title: "3. Le service se disperse au lieu de faire la queue",
    text: "Un buffet unique aligne trente personnes et vide la salle. Trois points de service — une planche froide près de l'entrée, un poste chaud au fond, un bar séparé — répartissent les invités dans l'espace et suppriment l'attente, qui est la seule chose dont se souviennent ceux qui l'ont subie.",
  },
];

const creneaux = [
  "17h — accueil : les invités arrivent du bureau en tenue d'été, le bar est déjà servi",
  "18h — les planches froides sortent : elles supportent l'attente sans se dégrader",
  "19h30 — le chaud arrive par vagues successives plutôt qu'en une seule fois",
  "21h — la lumière du jour baisse et l'éclairage intérieur prend le relais sans rupture",
  "22h — le bar et la musique prennent la suite ; du jeudi au dimanche, la piste ouvre à minuit",
];

const formats = [
  {
    title: "Jusqu'à 50 personnes : un espace réservé dans la salle",
    text: "Dès dix invités, un espace dédié peut être réservé. C'est la configuration la plus proche d'une réception de jardin : tout le monde se croise, le bar devient le point de ralliement et le buffet tient sur une seule grande table.",
  },
  {
    title: "De 50 à 150 : privatisation partielle",
    text: "Le groupe occupe une partie de l'établissement pendant que le reste continue de vivre. Les points de service se multiplient, la déambulation reste possible, et l'assemblée évite l'atmosphère figée d'une salle louée pour elle seule.",
  },
  {
    title: "De 150 à 500 : la soirée occupe tout le lieu",
    text: "Debout, la capacité atteint 500 personnes ; en repas assis, elle descend autour de 250. À cette échelle, le buffet se découpe en zones thématiques, la circulation se dessine comme un parcours, et les prises de parole passent au micro.",
  },
];

const faq = [
  {
    q: "Peut-on organiser une garden-party d'entreprise sans jardin ?",
    a: "Oui, et c'est le cas le plus courant à Paris. Ce qui définit une garden-party n'est pas le sol mais le rythme : arriver à la lumière du jour, manger debout, circuler librement. Le Prince Palace ne dispose pas d'espace extérieur : la soirée se tient en salle, avec une mise en scène — végétation, lumière chaude, service dispersé — qui reprend les codes de l'été.",
  },
  {
    q: "Quelle est la bonne période pour une garden-party d'entreprise à Paris ?",
    a: "De fin mai à début juillet, puis en septembre. Juin reste le mois le plus demandé : les jours y sont les plus longs et la météo la plus fiable. Un lieu parisien doté d'un véritable extérieur se réserve souvent six à douze mois à l'avance, alors qu'une salle se confirme plus tardivement.",
  },
  {
    q: "Combien d'invités peut accueillir une garden-party en intérieur ?",
    a: "En formule debout, l'établissement reçoit jusqu'à 500 personnes ; en repas assis, la capacité tourne autour de 250 convives. Un espace dédié est possible dès dix personnes, la privatisation partielle se situe entre 50 et 150 invités, et la privatisation totale monte jusqu'à 500.",
  },
  {
    q: "Faut-il prévoir un plan B en cas de pluie ?",
    a: "En salle, la question ne se pose pas : aucune décision de repli à prendre l'avant-veille, aucune tente à monter dans l'après-midi. C'est l'argument principal d'une garden-party en intérieur, la météo parisienne de juin restant imprévisible même à quarante-huit heures.",
  },
  {
    q: "Peut-on danser après le buffet ?",
    a: "Du jeudi au dimanche, l'établissement reçoit jusqu'à 5h du matin avec un DJ à partir de minuit. Du lundi au mercredi, la salle ferme à minuit. Le jour choisi détermine donc si la soirée se termine avec le dessert ou se prolonge en club.",
  },
  {
    q: "Quel dress code indiquer sur l'invitation ?",
    a: "« Tenue d'été » suffit dans la plupart des cas, en précisant que la veste n'est pas nécessaire. L'invitation doit aussi indiquer l'heure d'arrivée et le fait que le repas est debout : c'est ce qui évite les invités en talons hauts arrivés pour un dîner assis de trois heures.",
  },
];

export default function GardenPartyEntreprise() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Garden-party d'entreprise à Paris : garder les codes de l'été sans pelouse",
      description:
        "Organiser une garden-party d'entreprise à Paris 8 : les codes de l'été, le calendrier de réservation, le buffet debout et les formats de 10 à 500 invités.",
      author: { "@type": "Organization", name: "Prince Palace" },
      publisher: { "@type": "Organization", name: "Prince Palace" },
      mainEntityOfPage:
        "https://restaurantchampselysees.fr/garden-party-entreprise-paris",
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
        title="Garden-party d'entreprise à Paris 8e | Prince Palace"
        description="Garden-party d'entreprise en soirée à Paris 8 : les codes de l'été sans pelouse, le calendrier de réservation et les formats de 10 à 500 invités."
        path="/garden-party-entreprise-paris"
        jsonLd={jsonLd}
      />

      <HeroSection
        image={hero}
        alt="Cocktail bleu turquoise servi dans un verre à pied lors d'une soirée d'été au Prince Palace, Champs-Élysées"
        priority
      >
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.35em] text-primary text-xs sm:text-sm mb-5">
            Soirée d'été
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Garden-party d'entreprise : les codes de l'été tiennent sans pelouse
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
            On cherche une garden-party dans les jardins de Paris. Ils sont rares, réservés un an
            à l'avance, et dépendants d'une météo qui ne prévient pas. Ce que les invités
            retiennent, pourtant, n'est jamais le gazon.
          </p>
          <a
            href={whatsappLink(GARDEN_MESSAGE)}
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
            Ce dont les invités se souviennent n'est pas le gazon
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Interrogez dix personnes sur la dernière garden-party d'entreprise à laquelle elles ont
            assisté : aucune ne décrira la pelouse. Elles parleront d'une soirée passée debout, à
            piocher dans une planche en discutant avec quelqu'un qu'elles n'avaient jamais croisé
            au bureau. Ces sensations viennent de trois décisions — l'heure d'arrivée, l'absence de
            places assignées, la dispersion du service — et aucune ne dépend d'un extérieur.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois codes donnent le ton, avant même la décoration
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Un lieu, quelques plantes et un buffet bien placé suffisent — à condition de respecter
            l'ordre du déroulé.
          </p>
          <div className="space-y-8">
            {codes.map((c) => (
              <div key={c.title}>
                <h3 className="font-playfair text-xl mb-2 text-primary">{c.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Ce qu'une salle sans pelouse retire de la facture
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Une garden-party en extérieur ajoute au devis une série de postes que personne
            n'anticipe : la tente et son plancher, le mobilier de jardin, l'éclairage autonome,
            l'alimentation de la sonorisation, l'assurance annulation météo, et parfois une butée
            horaire de musique liée au voisinage. Sur une soirée de 150 personnes, ces lignes pèsent
            souvent plus lourd que le buffet.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            À l'intérieur, la météo cesse d'être un sujet d'organisation : pas de repli à arbitrer
            la veille, pas de montage dans l'après-midi. Le budget se concentre sur ce que les
            invités remarquent vraiment — l'assiette, le bar et le son — tandis que l'impression de
            plein air se travaille en amont avec l'équipe : volumes végétaux et éclairage chaud.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Le calendrier : une date de juin se joue en janvier
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Les entreprises concentrent leurs garden-parties sur trois fenêtres : fin mai et juin
            pour le pic, début juillet avant les départs, puis septembre. Les adresses parisiennes
            dotées d'un véritable jardin se réservent six à douze mois à l'avance : une date de juin
            se décide donc en janvier. Une salle se confirme plus tard, absorbe sans discussion le
            scénario d'une soirée fraîche, et sauve l'événement quand la direction tranche
            tardivement.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Le déroulé, de 17h à la tombée du jour
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            L'ouverture aux groupes à 17h tombe à l'heure où les équipes quittent le bureau : la
            formule tient un soir de semaine, sans passage à la maison.
          </p>
          <ul className="space-y-3">
            {creneaux.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Un buffet qui tient quatre heures debout
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Une garden-party se juge à la facilité de manger d'une seule main, un verre dans
            l'autre. Planches à partager, bouchées et bols individuels répondent à cette
            contrainte ; un plat en sauce n'y survit pas.
          </p>
          <img
            src={planche}
            alt="Planche de toasts gratinés et bol de salade servis sur un plateau en bois pour un buffet debout au Prince Palace"
            width={1200}
            height={900}
            loading="lazy"
            className="rounded-2xl w-full object-cover aspect-[4/3] border border-primary/20 mb-6"
          />
          <p className="text-muted-foreground leading-relaxed mb-4">
            Deux erreurs reviennent dans presque tous les débriefings. La première est de tout
            sortir à l'ouverture : les pièces froides posées à 17h sont sèches à 20h, et les
            invités arrivés plus tard ne trouvent qu'un buffet déjà entamé. La seconde est de
            concentrer le service sur un seul point, ce qui transforme la soirée en file d'attente.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Le bar compte autant que la cuisine : un comptoir unique sature dès cent personnes. Un
            poste principal, une station sans alcool et un service au plateau maintiennent la
            circulation, vrai indicateur de réussite d'une soirée debout.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois formats selon le nombre d'invités
          </h2>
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
            Les informations qui font un devis juste du premier coup
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Six données suffisent : la date et le jour, l'effectif attendu, le format debout ou
            assis, l'heure d'arrivée, la formule de bar et le niveau de mise en scène végétale.
            Précisez aussi les prises de parole : elles changent la disposition de la salle.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Pour préparer la suite, comparez avec le{" "}
            <Link to="/cocktail-dinatoire-paris" className="text-primary hover:underline">
              cocktail dînatoire
            </Link>{" "}
            si la soirée reste entièrement debout, la{" "}
            <Link to="/privatisation-restaurant-paris" className="text-primary hover:underline">
              privatisation du restaurant
            </Link>{" "}
            pour un accueil à votre nom, la{" "}
            <Link to="/soiree-dansante-paris" className="text-primary hover:underline">
              soirée dansante
            </Link>{" "}
            si la piste compte plus que le buffet, ainsi que la{" "}
            <Link to="/soiree-entreprise-paris" className="text-primary hover:underline">
              soirée d'entreprise
            </Link>{" "}
            et les{" "}
            <Link to="/evenementiel" className="text-primary hover:underline">
              formules événementielles
            </Link>
            . Réservations au {SITE.phone}. L'adresse : angle du 76 avenue des Champs-Élysées et du
            59 rue de Ponthieu, 75008 Paris — après 22h, l'accès se fait par la rue de Ponthieu.
          </p>
        </Reveal>
      </article>

      <section className="container py-20 sm:py-28 border-t border-primary/10">
        <Reveal className="max-w-2xl mb-14">
          <p className="uppercase tracking-[0.3em] text-primary text-xs mb-4">Questions fréquentes</p>
          <h2 className="font-playfair text-3xl sm:text-4xl">
            Garden-party d'entreprise : vos questions
          </h2>
        </Reveal>
        <Reveal className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={i} value={`garden-faq-${i}`} className="border-primary/15">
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
              Calez la date de votre soirée d'été
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Effectif, format, heure d'arrivée : demandez un devis pour votre garden-party, ou
              réservez directement une table pour un groupe plus restreint.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(GARDEN_MESSAGE)}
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
