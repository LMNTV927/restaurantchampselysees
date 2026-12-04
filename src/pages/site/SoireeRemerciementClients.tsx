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
import accueil from "@/assets/site/event-soiree.jpg";

const CLIENTS_MESSAGE =
  "Bonjour Prince Palace, je souhaite organiser une soirée de remerciement clients. Date envisagée : ... / Nombre d'invités : ... / Conjoints conviés (oui/non) : ... / Format (cocktail debout ou dîner assis) : ...";

const regles = [
  {
    title: "1. Un compte par table, jamais deux du même secteur",
    text: "Deux clients concurrents assis à la même tablée passent la soirée à surveiller ce que l'autre commande. Le réflexe d'un commercial est de regrouper ses grands comptes : c'est exactement ce qu'il faut éviter. Une table mêle des secteurs différents, personne n'a de voisin à jauger.",
  },
  {
    title: "2. Un référent par table, et ce n'est pas le chargé de compte",
    text: "Celui qui connaît le mieux un client est aussi celui avec qui il parle toute l'année : les laisser ensemble ne produit rien de neuf. Le référent est un collègue d'un autre service, briefé sur les noms et les métiers des convives, dont le seul rôle est de faire circuler la conversation.",
  },
  {
    title: "3. Prénom et société sur le carton, rien d'autre",
    text: "Mentionner la fonction crée une hiérarchie invisible qui fige les échanges : le directeur achats d'un côté, les chefs de projet de l'autre. Le carton le plus utile tient en deux lignes — un prénom et une entreprise — et laisse la conversation décider du reste.",
  },
  {
    title: "4. Le client arrive par son nom, pas par un badge à épingler",
    text: "Un invité accueilli par « bonsoir, vous êtes bien chez X » entre dans la soirée détendu. Le portique d'accueil avec liste et badge obligatoire donne le ton d'un salon professionnel, et chaque invité passe les vingt premières minutes à chercher sa place.",
  },
];

const reperes = [
  "Trois minutes au micro : au-delà, la salle décroche et le service se décale",
  "Aucun chiffre commercial, ni chiffre d'affaires ni nombre de clients — on remercie des personnes, pas un portefeuille",
  "Aucune annonce de produit ou de service : un lancement a sa propre soirée",
  "La prise de parole debout, à l'apéritif, avant que les tables ne se forment",
  "Au-delà de cent convives, les noms remerciés passent à l'écran : à l'oral, seules les premières rangées entendent",
];

const formats = [
  {
    title: "Jusqu'à 50 invités : une tablée ou un espace dédié",
    text: "C'est le format où tout le monde se parle réellement : une grande table, ou un espace réservé qui se réserve dès dix personnes. Le mot d'ouverture se fait debout, verre à la main, et le repas commence sans cérémonie.",
  },
  {
    title: "De 50 à 150 : plusieurs tables, privatisation partielle",
    text: "À partir de plusieurs tablées, le plan de table devient le vrai sujet et le référent par table devient indispensable. Un espace privatisé en partie permet de mêler les invités sans que l'établissement s'arrête : le reste de la salle continue de vivre, ce qui évite l'atmosphère de salle de conférence.",
  },
  {
    title: "De 150 à 500 : la soirée devient un événement de marque",
    text: "À cette échelle, l'accueil se fait en cocktail debout, avec plusieurs points de service pour éviter la file unique. En dîner assis, la capacité plafonne autour de 250 couverts ; en cocktail, la même salle reçoit jusqu'à 500 personnes. La prise de parole se cale alors entre le plat et le dessert.",
  },
];

const creneaux = [
  "17h — accueil debout : les invités arrivent directement du bureau, en fin de journée de travail",
  "18h15 — mot du dirigeant, trois minutes, avant que les groupes ne se figent",
  "19h — passage à table, comptes mélangés et référent par tablée",
  "21h — café et circulation libre, le moment où les échanges entre clients se nouent vraiment",
  "22h — fin du dîner ; du jeudi au dimanche, la soirée se prolonge jusqu'à 5h",
];

const faq = [
  {
    q: "Combien de clients faut-il convier pour que la soirée fonctionne ?",
    a: "Le seuil utile se situe autour de trente invités : en dessous, chaque client reste avec son chargé de compte et le mélange ne se produit pas. Entre trente et cinquante, une tablée unique suffit. Au-delà de cinquante, il faut plusieurs tables et un référent par table.",
  },
  {
    q: "Faut-il convier les conjoints à une soirée de remerciement clients ?",
    a: "Cela dépend de la nature de la soirée. Un dîner de fin d'année ou une soirée festive s'y prête bien : les conjoints allègent le ton et les conversations sortent du cadre professionnel. Une soirée où l'entreprise présente sa feuille de route, en revanche, se tient sans conjoints, avec un format plus court et plus cadré.",
  },
  {
    q: "Peut-on projeter une présentation pendant la soirée clients ?",
    a: "Un écran et un vidéoprojecteur s'ajoutent au devis comme tout autre équipement, en le précisant dès la demande. En pratique, une projection de plus de cinq minutes transforme la soirée en réunion : mieux vaut réserver l'écran à un film de trois minutes ou aux noms des invités remerciés.",
  },
  {
    q: "Comment éviter que la soirée ressemble à un salon commercial ?",
    a: "Trois détails suffisent : pas de document commercial sur les tables, pas de badge nominatif obligatoire, et aucun discours de vente. L'invitation annonce elle-même une soirée et non une réunion : les invités arrivent alors avec l'intention de rencontrer d'autres personnes, pas de prendre des notes.",
  },
  {
    q: "Peut-on prolonger la soirée après le dîner ?",
    a: "Du jeudi au dimanche, l'établissement reçoit jusqu'à 5h du matin, avec une ambiance club et un DJ à partir de minuit. Du lundi au mercredi, la soirée s'arrête à minuit. Le jour retenu décide donc si le dîner est le point final ou la première partie d'une soirée plus longue.",
  },
];

export default function SoireeRemerciementClients() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline:
        "Soirée de remerciement clients : réussir une soirée de relation client",
      description:
        "Organiser une soirée de remerciement clients : plan de table, mot du dirigeant, conjoints, 30 à 500 invités. Restaurant événementiel à Paris 8e.",
      author: { "@type": "Organization", name: "Prince Palace" },
      publisher: { "@type": "Organization", name: "Prince Palace" },
      mainEntityOfPage:
        "https://restaurantchampselysees.fr/soiree-remerciement-clients-paris",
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
        title="Soirée de remerciement clients à Paris 8e | Prince Palace"
        description="Réussir une soirée de remerciement clients : plan de table, mot du dirigeant, conjoints, 30 à 500 invités. Restaurant événementiel Paris 8e."
        path="/soiree-remerciement-clients-paris"
        jsonLd={jsonLd}
      />

      <HeroSection
        image={hero}
        alt="Cocktail servi à l'accueil d'une soirée de remerciement clients au Prince Palace, avenue des Champs-Élysées"
        priority
      >
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.35em] text-primary text-xs sm:text-sm mb-5">
            Relation client
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Soirée de remerciement clients : on la juge aux échanges entre invités
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
            Une invitation suffit à remplir une salle. Elle ne suffit pas à faire parler deux clients
            qui ne se connaissaient pas — et c'est pourtant le seul résultat qui se mesure quinze
            jours plus tard.
          </p>
          <a
            href={whatsappLink(CLIENTS_MESSAGE)}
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
            Ce qui reste d'une soirée clients n'est pas le dîner
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Une soirée de remerciement s'organise souvent comme une réunion déplacée : une liste
            d'invités tirée du fichier client, un menu validé trois semaines avant, un discours du
            dirigeant. Le lendemain, ce qui remonte n'est ni l'entrée ni la qualité du service, mais
            le nom d'un client que l'on n'avait jamais rencontré, croisé à sa table.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Trois décisions séparent ces deux soirées, et aucune ne concerne le budget : la
            composition des tables, la longueur du mot d'ouverture, et le moment choisi pour prendre
            le micro.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Le plan de table est la seule décision vraiment commerciale
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Tout le reste — le menu, la lumière, la musique — se règle avec l'établissement. Le plan
            de table, lui, ne peut être confié qu'à ceux qui connaissent les clients. Quatre règles
            suffisent à le rendre utile.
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
            Le mot du dirigeant : trois minutes, aucun chiffre
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            C'est la séquence que tous les invités attendent et que la plupart des entreprises
            allongent. Cinq points la tiennent en trois minutes — et c'est ce qui la rend écoutée.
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
            src={accueil}
            alt="Verre de cocktail orange servi à la main pendant l'accueil d'une soirée clients au Prince Palace"
            width={1600}
            height={1200}
            loading="lazy"
            className="rounded-2xl w-full object-cover aspect-[4/3] border border-primary/20"
          />
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Convier les conjoints change le format, pas seulement le nombre
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Un « et votre conjoint ? » sur le carton double presque le nombre de couverts, et
            transforme la soirée : les conversations quittent le métier, les invités restent plus
            tard, la prise de parole se fait plus courte. C'est le bon choix pour une soirée festive
            de fin d'année.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Pour une soirée où l'entreprise expose sa feuille de route ou présente une équipe, mieux
            vaut au contraire un format court et professionnel, sans conjoints. Dans les deux cas,
            l'invitation doit le dire : c'est elle qui fixe la tenue et l'heure de retour.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois formats selon le nombre d'invités
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Le format se choisit au nombre de personnes qui doivent pouvoir se parler, pas au nombre
            de clients inscrits au portefeuille.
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
            Le minutage, de la sortie du bureau au dernier verre
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Une soirée clients ne commence pas à l'heure d'un dîner, mais à celle où les invités
            quittent leur travail : les groupes sont reçus dès 17h, ce qui permet un apéritif sans
            finir trop tard.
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
            Les informations qui font un devis juste
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Quatre données suffisent : la date, le nombre d'invités, la présence de conjoints et le
            format souhaité — cocktail debout ou dîner assis. Le plan de table se construit ensuite
            avec l'entreprise, jamais avec le traiteur. Précisez aussi le jour retenu : du lundi au
            mercredi, la salle rend la place à minuit ; du jeudi au dimanche, elle reste ouverte
            jusqu'à 5h.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Pour préparer la suite, voyez le{" "}
            <Link to="/cocktail-dinatoire-paris" className="text-primary hover:underline">
              cocktail dînatoire
            </Link>{" "}
            si la soirée reste debout, la{" "}
            <Link to="/privatisation-restaurant-paris" className="text-primary hover:underline">
              privatisation de la salle
            </Link>{" "}
            pour un accueil à votre nom, le{" "}
            <Link to="/diner-groupe-restaurant-paris" className="text-primary hover:underline">
              dîner de groupe
            </Link>{" "}
            pour une grande tablée, ainsi que la{" "}
            <Link to="/soiree-entreprise-paris" className="text-primary hover:underline">
              soirée d'entreprise
            </Link>{" "}
            et les{" "}
            <Link to="/evenementiel" className="text-primary hover:underline">
              formules événementielles
            </Link>
            . Renseignements au {SITE.phone} — Prince Palace, 76 avenue des Champs-Élysées et 59 rue
            de Ponthieu, 75008 Paris. Passé 22h, seule la seconde entrée reste ouverte.
          </p>
        </Reveal>
      </article>

      <section className="container py-20 sm:py-28 border-t border-primary/10">
        <Reveal className="max-w-2xl mb-14">
          <p className="uppercase tracking-[0.3em] text-primary text-xs mb-4">Questions fréquentes</p>
          <h2 className="font-playfair text-3xl sm:text-4xl">Organiser la soirée clients : vos questions</h2>
        </Reveal>
        <Reveal className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={i} value={`clients-faq-${i}`} className="border-primary/15">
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
              Fixez la date de votre soirée clients
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Nombre d'invités, conjoints, format souhaité : demandez un devis pour la soirée de
              remerciement, ou réservez directement pour un dîner en comité réduit.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(CLIENTS_MESSAGE)}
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
