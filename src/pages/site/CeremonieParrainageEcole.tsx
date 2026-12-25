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

const PARRAINAGE_MESSAGE =
  "Bonjour Prince Palace, notre école organise la cérémonie de parrainage de sa promotion. Établissement : ... / Date envisagée : ... / Nombre d'étudiants attendus : ... / Nombre de parrains et marraines : ... / Format souhaité (cocktail, assis ou mixte) : ... / Devis au nom de l'école, de la fondation ou d'une entreprise marraine : ...";

const arbitrages = [
  {
    title: "L'horaire se cale sur le dernier cours, pas sur le protocole",
    text: "Une promotion quitte l'amphithéâtre entre 18h et 18h30 selon les maquettes. Annoncer la soirée à 19h45 plutôt qu'une réception à 18h évite une salle à moitié vide devant le bar ; les parrains, eux, sortent de leur bureau plus tard encore.",
  },
  {
    title: "Un binôme par tablée, jamais une table par entreprise",
    text: "Laisser les étudiants se regrouper reconstitue le groupe de travaux dirigés et laisse les parrains entre collègues en bout de table. Un parrain, une marraine et six ou sept élèves de cursus différents qui ne se connaissent pas : la conversation tient jusqu'au dessert.",
  },
  {
    title: "Le carton annonce le métier visé, jamais le logo du cabinet",
    text: "Le nom d'une entreprise sur un carton transforme l'étudiant en candidat. Prénom, formation d'origine et fonction exercée suffisent : un élève qui choisit de s'asseoir devant un directeur juridique cherche un parcours, pas une promesse d'embauche.",
  },
  {
    title: "Trois lignes de facturation tranchées avant les invitations",
    text: "L'école règle les couverts de ses élèves, l'entreprise qui envoie son parrain règle le sien, la fondation ou l'association des anciens prend parfois l'ensemble. Écrire qui paie quoi sur le devis épargne au bureau des stages les relances de décembre.",
  },
];

const reperes = [
  {
    title: "Le mot du responsable du parrainage : cinq minutes",
    text: "Il rappelle le cadre — nombre de rendez-vous attendus dans l'année, ce que l'école met à disposition, à qui signaler un binôme qui ne se parle plus. Rien sur l'histoire de l'établissement : la salle la connaît déjà.",
  },
  {
    title: "Le témoignage du parrain de l'an dernier : quatre minutes",
    text: "Pas un succès, une erreur. Un ancien binôme raconte ce qu'il a mal fait — des visioconférences repoussées, un déjeuner annulé — et comment il a rattrapé le coup. C'est la seule prise de parole que les étudiants écoutent sans regarder leur téléphone.",
  },
  {
    title: "L'appel des binômes : huit minutes",
    text: "Chaque parrain nomme son filleul au micro, avant que le service ne démarre, quand la salle écoute encore. La liste complète reste ensuite projetée pendant le repas pour que la table voisine sache qui est assis où.",
  },
];

const creneaux = [
  "17h — l'équipe du parrainage investit l'espace et installe le panneau des binômes",
  "19h — arrivée des parrains et des marraines, premier verre debout",
  "19h50 — appel des binômes au micro, huit minutes, avant le début du service",
  "20h15 — passage aux tables composées par le bureau des stages",
  "21h30 — témoignage du parrain de l'an dernier, puis photo de la promotion",
  "minuit — fermeture du lundi au mercredi ; du jeudi au dimanche, le DJ enchaîne jusqu'à 5h",
];

const formats = [
  {
    title: "Moins de trente étudiants : le parrainage d'un master",
    text: "Un espace réservé existe dès dix convives. Une promotion de ce volume tient sur deux ou trois grandes tables, un binôme par table, et le mot d'ouverture se raccourcit à deux minutes.",
  },
  {
    title: "Cinquante à cent cinquante convives : la promotion complète",
    text: "Une partie de la salle est privatisée. La place laissée debout permet d'accueillir sans drame les retardataires du cours du soir et les parrains bloqués au bureau, sans déranger le service.",
  },
  {
    title: "Cent cinquante à cinq cents : plusieurs promotions le même soir",
    text: "Quand une école appelle deux ou trois promotions à la même date, le lieu entier se déroule — environ deux cent cinquante couverts assis, jusqu'à cinq cents personnes debout pour le cocktail d'ouverture.",
  },
];

const faq = [
  {
    q: "Comment organiser la cérémonie de parrainage d'une promotion à Paris ?",
    a: "L'établissement reçoit les groupes dès 17h : le bureau des stages installe son panneau de binômes avant l'arrivée des invités, la cérémonie se tient entre 19h et 21h, puis le dîner assis s'ouvre sur l'appel des binômes.",
  },
  {
    q: "Combien de convives une école peut-elle réunir pour un parrainage ?",
    a: "Un espace réservé est possible dès dix personnes, une privatisation partielle de cinquante à cent cinquante convives, et jusqu'à cinq cents places debout dans tout l'établissement, soit environ deux cent cinquante couverts assis.",
  },
  {
    q: "Faut-il un plan de table ou laisser les invités s'installer librement ?",
    a: "Un plan composé par le bureau des stages donne de meilleurs résultats : un binôme par table, les étudiants de formations différentes mélangés. Le placement libre reconstitue les groupes d'amis et laisse les parrains discuter entre eux.",
  },
  {
    q: "Qui règle la place des étudiants et celle des parrains ?",
    a: "Le devis peut être établi au nom de l'école, de sa fondation ou d'une entreprise marraine qui invite plusieurs binômes. Le détail poste par poste du repas, des boissons et de l'espace facilite le passage en comptabilité.",
  },
  {
    q: "Jusqu'à quelle heure la soirée peut-elle se prolonger ?",
    a: "Du lundi au mercredi, l'établissement ferme à minuit. Du jeudi au dimanche, un DJ prend le relais à minuit et la nuit continue jusqu'à 5h ; après 22h, l'entrée se fait par le 59 rue de Ponthieu.",
  },
  {
    q: "Une association d'anciens élèves peut-elle s'associer à la cérémonie ?",
    a: "Oui, ses membres peuvent être invités comme parrains ou comme table d'accueil. Une soirée de retrouvailles entre diplômés de plusieurs décennies relève en revanche d'un autre format, décrit sur la page réservée aux retrouvailles d'anciens élèves.",
  },
];

export default function CeremonieParrainageEcole() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Cérémonie de parrainage d'une promotion d'école : le dîner des binômes",
      description:
        "Organiser la cérémonie de parrainage d'une promotion d'école à Paris 8 : binômes parrain-filleul, tables brassées, horaires calés sur les cours et devis détaillé.",
      author: { "@type": "Organization", name: "Prince Palace" },
      publisher: { "@type": "Organization", name: "Prince Palace" },
      mainEntityOfPage: "https://restaurantchampselysees.fr/ceremonie-parrainage-ecole-paris",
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
        title="Cérémonie de parrainage d'école à Paris 8 | Prince Palace"
        description="Cérémonie de parrainage d'une promotion à Paris 8 : binômes parrain-filleul, tables brassées, horaires calés sur les cours et devis détaillé pour l'école."
        path="/ceremonie-parrainage-ecole-paris"
        jsonLd={jsonLd}
      />

      <HeroSection
        image={hero}
        alt="Planche à partager et assiettes servies à table au Prince Palace, dîner de cérémonie de parrainage d'une promotion d'école à Paris"
        priority
      >
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.35em] text-primary text-xs sm:text-sm mb-5">
            Parrainage d'école
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Cérémonie de parrainage d'une promotion d'école : le dîner des binômes
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
            Un parrain, un filleul, douze mois d'engagement : la soirée qui scelle la promesse tient
            sur une décision de plan de table. Ce que le bureau des stages doit trancher avant
            d'envoyer les invitations.
          </p>
          <a
            href={whatsappLink(PARRAINAGE_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-button inline-block bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
          >
            Demander un devis parrainage
          </a>
        </div>
      </HeroSection>

      <article className="container py-20 sm:py-28 max-w-3xl">
        <Reveal>
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Une soirée d'engagement, pas une cérémonie de remise de récompenses
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Chaque automne, une école d'ingénieurs, de commerce ou de journalisme présente sa
            nouvelle promotion à ceux qui la suivront un an durant. Personne ne monte sur scène pour
            un trophée : on vient signer un binôme, celui d'un professionnel et d'un étudiant qui
            n'ont aucune raison de se connaître.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            La difficulté est horaire. Les cours s'achèvent entre 18h et 18h30 et les parrains
            sortent du bureau plus tard encore. L'espace est donc pris dès 17h par l'équipe qui
            installe son panneau, mais le gros des arrivées se situe entre 19h et 19h45 — un verre
            debout absorbe l'étalement sans que le premier plat ne refroidisse.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Quatre décisions que le bureau des stages arrête à l'avance
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Elles se prennent en réunion, six semaines avant la date. Réglées la veille, elles
            produisent une salle où les étudiants restent entre eux et les parrains entre collègues.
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
            Trois prises de parole, dix-sept minutes en tout
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Un parrainage ne tient pas sur un long discours. Trois séquences suffisent — le cadre,
            l'aveu d'un échec, l'appel des noms — à condition que le micro soit branché avant
            l'arrivée et que la salle n'ait pas encore commencé à manger.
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
            Le déroulé d'une soirée de semaine, cours compris
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Ce minutage vaut pour un mardi ou un mercredi ; à partir du jeudi, la fin de nuit change
            de nature.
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
            alt="Cocktail bleu servi dans un verre à pied, verre d'accueil de la cérémonie de parrainage au Prince Palace"
            width={1920}
            height={1080}
            loading="lazy"
            className="rounded-2xl w-full object-cover aspect-video border border-primary/20"
          />
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois volumes de salle selon la taille de la promotion
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Le nombre de parrains compte autant que celui des étudiants : prévoyez un professionnel
            pour six à huit élèves, soit trois tables de dix pour une promotion de vingt-cinq.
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
            Devis, accès et distinctions avec les autres soirées d'école
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Le devis est établi au nom de l'établissement, de sa fondation ou d'une entreprise
            marraine qui invite plusieurs binômes, avec le détail poste par poste du repas, des
            boissons et de l'espace. Deux portes desservent l'adresse — 76 avenue des Champs-Élysées
            et 59 rue de Ponthieu, 75008 Paris — et après 22h, seule la seconde reste ouverte ; les
            stations George V et Franklin D. Roosevelt sont à quelques minutes.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Une soirée qui rassemble des diplômés de plusieurs décennies n'a rien à voir avec un
            parrainage : elle est décrite sur la page des{" "}
            <Link to="/soiree-alumni-anciens-eleves-paris" className="text-primary hover:underline">
              retrouvailles d'anciens élèves
            </Link>
            . Pour un volume important avant le repas, voyez le{" "}
            <Link to="/cocktail-dinatoire-paris" className="text-primary hover:underline">
              cocktail dînatoire
            </Link>{" "}
            ; pour les volumes et les espaces, la page de la{" "}
            <Link to="/privatisation-restaurant-paris" className="text-primary hover:underline">
              privatisation du restaurant
            </Link>{" "}
            les détaille. Réservation en ligne par créneaux de trente minutes ou par téléphone au{" "}
            {SITE.phone}.
          </p>
        </Reveal>
      </article>

      <section className="container py-20 sm:py-28 border-t border-primary/10">
        <Reveal className="max-w-2xl mb-14">
          <p className="uppercase tracking-[0.3em] text-primary text-xs mb-4">Questions fréquentes</p>
          <h2 className="font-playfair text-3xl sm:text-4xl">
            Parrainage d'une promotion : vos questions
          </h2>
        </Reveal>
        <Reveal className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={i} value={`parrainage-${i}`} className="border-primary/15">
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
              Les binômes sont faits, reste à dresser leur table
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Effectif de la promotion, nombre de parrains, date de la cérémonie : demandez un devis
              au nom de l'école, ou venez visiter l'espace avec le bureau des stages.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(PARRAINAGE_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-button bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
              >
                Demander un devis parrainage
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
