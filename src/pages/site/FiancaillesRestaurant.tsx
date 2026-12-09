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

const FIANCAILLES_MESSAGE =
  "Bonjour Prince Palace, je souhaite organiser un dîner de fiançailles. Date envisagée : ... / Nombre d'invités : ... / Nombre de familles à réunir : ... / Prise de parole prévue : oui ou non";

const regles = [
  {
    title: "1. Une heure d'arrivée unique pour les deux côtés",
    text: "Le premier quart d'heure décide de toute la soirée. Si une famille est là depuis vingt minutes quand l'autre arrive, elle a déjà formé un groupe compact au bar. Fixer une heure unique pour tout le monde.",
  },
  {
    title: "2. Alterner les deux côtés au couvert près, jamais par blocs",
    text: "Un plan où chaque famille occupe une moitié de table reconstitue deux camps qui se regardent. Rompre la ligne tous les deux couverts, avec les fiancés au point de jonction : les voisins immédiats de chacun appartiennent à l'autre famille.",
  },
  {
    title: "3. Placer les grands-parents près du centre, pas au bout",
    text: "Aux extrémités d'une tablée, on ne parle qu'à son voisin direct. Les aînés, qui connaissent les histoires les plus utiles à la conversation, tiennent mieux leur rôle à deux places du centre : ils entendent les deux côtés.",
  },
  {
    title: "4. Prévoir un espace debout pour la fin de soirée",
    text: "Une tablée de dix-huit personnes ne permet qu'une conversation par voisinage. Après le dessert, le passage au bar et aux tables hautes redistribue les groupes : c'est là que se nouent les échanges retardés.",
  },
];

const creneaux = [
  "19h — arrivée des deux familles à la même heure, apéritif servi dans un espace distinct de la salle à manger",
  "19h45 — passage à table avec les places alternées déjà tenues par des marque-places nominatifs",
  "20h15 — entrée servie simultanément partout, ce qui coupe les conversations en cours et en relance de nouvelles",
  "21h — les deux prises de parole, une par famille, pendant que la cuisine prépare le plat et n'occupe plus la salle",
  "22h — dessert puis photos debout, le bar reprend le relais à proximité des tables",
  "minuit — du jeudi au dimanche, l'ambiance bascule en club ; du lundi au mercredi, la salle ferme à minuit",
];

const formats = [
  {
    title: "Six à dix personnes : une table, un menu unique",
    text: "À cet effectif, la réservation classique suffit. Le point à trancher n'est pas la salle mais la carte : laisser huit personnes composer leur menu devant des belles-familles qui se découvrent prend un temps que personne ne remarque, sauf les serveurs.",
  },
  {
    title: "Douze à trente : un espace réservé dans la salle",
    text: "Dès dix convives, un espace dédié se réserve sans privatiser l'établissement. C'est le format le plus fréquent : assez de monde pour que les deux familles se mélangent, assez peu pour qu'une prise de parole porte sans micro.",
  },
  {
    title: "Cinquante à cent cinquante : privatisation partielle",
    text: "Quand les fiançailles deviennent une réception — cousins, amis, collègues — une partie du lieu se privatise : zone réservée, discours au micro et service dédié, tout en gardant l'ambiance d'un restaurant plutôt que d'une salle à louer.",
  },
];

const devis = [
  "Le menu unique plutôt que la carte : il stabilise le budget par personne et accélère le service",
  "La durée réelle de la soirée : un dîner de fiançailles s'étire souvent au-delà de quatre heures",
  "Les bouteilles ouvertes pour les toasts, à caler sur le nombre de prises de parole",
  "La décoration légère — fleurs, marque-places, panneau d'accueil — qui n'est pas incluse par défaut",
  "Le prolongement en ambiance club après minuit, du jeudi au dimanche",
];

const faq = [
  {
    q: "Peut-on organiser un dîner de fiançailles au Prince Palace ?",
    a: "Oui. Le lieu reçoit les dîners de fiançailles comme n'importe quel événement privé : table dressée, menu arrêté à l'avance, service dédié et possibilité de prendre la parole. Il ne s'agit pas d'une salle de réception avec cérémonie, mais d'un restaurant qui accueille un groupe de six à cent cinquante personnes, et jusqu'à cinq cents en privatisation totale.",
  },
  {
    q: "Combien d'invités prévoir pour des fiançailles ?",
    a: "Le format le plus courant réunit entre douze et trente personnes, ce qui permet de mixer les deux familles sans que la soirée devienne une réception. Une table de six à dix convient très bien à une rencontre au calme, et une privatisation partielle dès cinquante invités si les cousins et les amis s'ajoutent.",
  },
  {
    q: "Faut-il un menu unique ou la carte pour un dîner de fiançailles ?",
    a: "Le menu unique est presque toujours préférable. Il évite que la commande s'éternise entre des convives qui ne se connaissent pas, garantit un budget par personne connu à l'avance et permet de servir tout le monde en même temps, ce qui relance les conversations à chaque plat.",
  },
  {
    q: "Peut-on faire sa demande en mariage sur place avant les fiançailles ?",
    a: "Oui, et la discrétion se prépare : signalez-le à la réservation, l'équipe cale alors le moment avec le service et prévoit une table à l'écart. Le bar et l'ambiance feutrée de la salle permettent de rester entre deux personnes avant de prolonger la soirée, éventuellement en musique à partir de minuit du jeudi au dimanche.",
  },
  {
    q: "À quelle heure commencer la soirée ?",
    a: "L'établissement ouvre ses portes aux groupes à 17h, mais un dîner de fiançailles démarre en pratique vers 19h pour tenir jusqu'à 22h-23h. Une heure d'arrivée unique pour les deux familles reste la règle la plus utile : elle évite qu'un côté de la tablée soit déjà formé quand l'autre arrive.",
  },
  {
    q: "Peut-on prolonger les fiançailles en soirée dansante ?",
    a: "Du jeudi au dimanche, la salle reçoit jusqu'à 5h du matin et le DJ prend le relais à partir de minuit, sans changement de lieu pour les invités. Du lundi au mercredi, la soirée se termine à minuit : le jour choisi détermine donc le rythme de la fin de soirée, à arbitrer dès la réservation.",
  },
];

export default function FiancaillesRestaurant() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Fiançailles au restaurant à Paris : le dîner des deux familles",
      description:
        "Organiser un dîner de fiançailles à Paris 8 : plan de table entre deux familles, moment des prises de parole, déroulé et formats de 6 à 150 invités.",
      author: { "@type": "Organization", name: "Prince Palace" },
      publisher: { "@type": "Organization", name: "Prince Palace" },
      mainEntityOfPage: "https://restaurantchampselysees.fr/fiancailles-restaurant-paris",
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
        title="Fiançailles au restaurant à Paris 8e | Prince Palace"
        description="Dîner de fiançailles à Paris 8 : plan de table entre deux familles, moment des discours, déroulé de 19h à minuit et formats de 6 à 150 invités."
        path="/fiancailles-restaurant-paris"
        jsonLd={jsonLd}
      />

      <HeroSection
        image={hero}
        alt="Assiette dressée servie à table sur une banquette du Prince Palace pour un dîner de fiançailles aux Champs-Élysées"
        priority
      >
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.35em] text-primary text-xs sm:text-sm mb-5">
            Dîner de famille
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Fiançailles au restaurant : le dîner où les deux familles se rencontrent
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
            Des fiançailles ne se mesurent pas au nombre d'invités. Elles se jouent sur une seule
            chose : deux familles qui ne se connaissent pas doivent se parler pendant trois heures,
            et tout se décide avant que le premier plat n'arrive.
          </p>
          <a
            href={whatsappLink(FIANCAILLES_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-button inline-block bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
          >
            Demander un devis fiançailles
          </a>
        </div>
      </HeroSection>

      <article className="container py-20 sm:py-28 max-w-3xl">
        <Reveal>
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Le vrai enjeu n'est pas la fête, c'est la première heure
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Dans presque tous les dîners de fiançailles, la moitié de la salle connaît les futurs
            mariés depuis l'enfance et l'autre moitié a été briefée dans la voiture. Chacun arrive
            avec la même crainte : ne pas avoir de quoi parler passé les salutations. Une soirée
            réussie n'est donc pas une soirée animée, c'est une soirée où les conversations se font
            sans que personne n'ait à les provoquer.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Trois décisions prises à la réservation font ce travail, et aucune ne concerne le menu.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Quatre règles de plan de table qui changent la soirée
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Elles tiennent sur une feuille et se règlent en dix minutes ; un plan improvisé produit
            deux camps polis qui se saluent en promettant de se revoir.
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
            Les prises de parole : deux voix, trois minutes chacune
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Le moment où les familles officialisent les fiançailles est court, et c'est ce qui le
            rend efficace. Une prise de parole par famille, de quatre-vingt-dix secondes à trois
            minutes, suffit : un mot sur la rencontre, un mot sur ce qui attend les fiancés, un
            toast. Au-delà, la seconde intervention paraît longue même quand elle est bonne.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Le placement dans le service compte autant que le texte : entre l'entrée et le plat,
            les allocutions tombent quand les convives ont échangé mais que la soirée n'est pas
            lancée ; entre le plat et le dessert, elles coupent le moment où les tables commencent
            à se mélanger. Le côté qui reçoit parle en premier, l'autre répond.
          </p>
          <img
            src={assiettes}
            alt="Quatre assiettes dressées vues du dessus avant le service d'un dîner de fiançailles au Prince Palace, Paris 8e"
            width={1600}
            height={1200}
            loading="lazy"
            className="rounded-2xl w-full object-cover aspect-[4/3] border border-primary/20"
          />
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Le déroulé d'une soirée qui ne retombe pas
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            L'établissement reçoit les groupes dès 17h ; un dîner de fiançailles se cale plus tard,
            le temps de rentrer du travail. Le minutage ci-dessous s'ajuste au jour choisi.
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
            Un détail oublié dans la moitié des dîners : les photos. Elles sortent au dessert, quand
            la lumière a baissé et que les convives sont debout. Repérer la zone la mieux éclairée
            dès l'arrivée évite des portraits sombres.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois formats selon le nombre de convives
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
            Ce qui fait bouger le devis
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Cinq postes expliquent l'essentiel de l'écart entre deux dîners du même effectif.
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
            Préparer la réservation, et la suite
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Quatre informations suffisent pour un devis juste : la date, l'effectif par famille,
            l'heure d'arrivée commune et le nombre de prises de parole. Le menu vient ensuite, une
            fois le nombre arrêté.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Si la date annoncée se transforme plus tard en mariage, la page sur le{" "}
            <Link to="/mariage-petit-comite-paris" className="text-primary hover:underline">
              mariage en petit comité
            </Link>{" "}
            reprend le même principe à une autre échelle, tandis que la{" "}
            <Link to="/privatisation-restaurant-paris" className="text-primary hover:underline">
              privatisation du restaurant
            </Link>{" "}
            détaille les volumes jusqu'à cinq cents personnes. Pour une célébration religieuse
            suivie d'un repas, le{" "}
            <Link to="/bapteme-restaurant-paris" className="text-primary hover:underline">
              baptême au restaurant
            </Link>{" "}
            suit la même logique de tablée, et le{" "}
            <Link to="/diner-groupe-restaurant-paris" className="text-primary hover:underline">
              dîner de groupe
            </Link>{" "}
            couvre les tablées plus larges. Le lieu se trouve au 76 avenue des Champs-Élysées et au
            59 rue de Ponthieu, 75008 Paris ; après 22h, l'entrée se fait par la rue de Ponthieu.
            Réservations au {SITE.phone}.
          </p>
        </Reveal>
      </article>

      <section className="container py-20 sm:py-28 border-t border-primary/10">
        <Reveal className="max-w-2xl mb-14">
          <p className="uppercase tracking-[0.3em] text-primary text-xs mb-4">Questions fréquentes</p>
          <h2 className="font-playfair text-3xl sm:text-4xl">
            Dîner de fiançailles : vos questions
          </h2>
        </Reveal>
        <Reveal className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={i} value={`fiancailles-faq-${i}`} className="border-primary/15">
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
              Organisons le dîner de vos fiançailles
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Date, effectif, nombre de familles à réunir : demandez un devis, ou réservez
              directement une table si vous préférez commencer par un dîner à deux.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(FIANCAILLES_MESSAGE)}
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
