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

const CLUB_MESSAGE =
  "Bonjour Prince Palace, je prépare la soirée de fin de saison de notre club. Discipline : ... / Date envisagée : ... / Nombre de licenciés et d'accompagnants : ... / Devis au nom de l'association (SIRET) : oui ou non";

const arbitrages = [
  {
    title: "1. Le tarif licencié et le tarif accompagnant",
    text: "Une soirée de club a deux prix : celui du licencié, souvent pris en charge en partie par l'association, et celui de l'adulte qui l'accompagne. Les deux s'écrivent sur la feuille d'inscription, sinon des familles arrivent en pensant ne rien devoir.",
  },
  {
    title: "2. Les éducateurs, invités ou payants",
    text: "Le bureau tranche avant d'ouvrir les inscriptions : les bénévoles qui encadrent toute l'année sont-ils les invités du club, ou règlent-ils leur part comme les autres ? Découvrir un montant au vestiaire passe toujours mal.",
  },
  {
    title: "3. L'heure de retour des catégories jeunes",
    text: "Fixer une heure de sortie distincte pour les mineurs, la porter sur l'autorisation parentale et donner un point de rendez-vous aux parents qui viennent chercher évite de courir après un enfant à minuit.",
  },
  {
    title: "4. L'assemblée générale, pendant ou à part",
    text: "Certains bureaux votent le bilan de la saison pendant le repas, d'autres préfèrent une réunion à froid. Les deux se défendent, mais une assemblée générale devant deux cents personnes assises ne tient jamais en quinze minutes.",
  },
];

const regles = [
  {
    title: "Citer toutes les catégories, pas seulement l'équipe première",
    text: "Les coupes du championnat sont remises un autre jour, par la ligue. Le club célèbre ce soir-là l'année entière : chaque section est appelée, y compris les équipes qui perdent encore tous leurs matchs.",
  },
  {
    title: "Vingt secondes par lauréat, chronomètre en main",
    text: "Un nom, une poignée de main, la photo, et on passe : à quarante récompenses, la remise tient dans un quart d'heure. La liste s'annonce à l'avance pour que les intéressés se lèvent au bon moment.",
  },
  {
    title: "Un trophée nominatif : le bénévole de l'année",
    text: "Le nom le plus attendu n'est pas celui du meilleur buteur, mais celui de la personne qui a compté les licences et tenu la buvette sous la pluie. Ce nom se choisit au bureau et s'annonce en une phrase.",
  },
];

const creneaux = [
  "18h — ouverture du lieu, qui laisse aux bénévoles le temps d'installer",
  "18h45 — accueil et vestiaire : les sacs de sport restent en dépôt",
  "19h30 — passage à table, après un apéritif debout qui absorbe les retards",
  "20h30 — remise des récompenses, placée avant le dessert",
  "22h — dessert servi puis libre circulation et bar ouvert",
  "minuit — bascule en club du jeudi au dimanche, fermeture à minuit les lundis, mardis et mercredis",
];

const formats = [
  {
    title: "Jusqu'à cinquante personnes : une grande table et un espace réservé",
    text: "Pour un club d'une seule discipline, un espace dédié suffit et la soirée tient autour d'une table unique : on peut encore appeler chaque licencié par son prénom.",
  },
  {
    title: "Cinquante à cent cinquante : une partie privatisée et une zone debout",
    text: "Le format des clubs qui alignent plusieurs catégories : les familles restent assises pendant le repas, les plus jeunes se retrouvent debout dès la fin des récompenses.",
  },
  {
    title: "Cent cinquante à cinq cents : le lieu entier et un seul point d'accueil",
    text: "L'arrivée par vagues demande un plan simple : une seule file, une liste classée par catégorie, un dirigeant au contrôle de l'entrée.",
  },
];

const faq = [
  {
    q: "Peut-on organiser la soirée de fin de saison d'un club au Prince Palace ?",
    a: "Oui : l'établissement reçoit les associations comme les entreprises, avec un espace réservé dès dix personnes, une privatisation partielle entre cinquante et cent cinquante invités et jusqu'à cinq cents personnes debout en privatisation totale.",
  },
  {
    q: "Le devis peut-il être libellé au nom de l'association ?",
    a: "Oui, c'est la formule habituelle pour un club. Indiquer le nom de l'association et son SIRET dès la demande permet d'obtenir un devis détaillé poste par poste, celui qu'un trésorier bénévole doit joindre à un dossier de subvention municipale.",
  },
  {
    q: "Les licenciés mineurs sont-ils acceptés ?",
    a: "Oui, à condition d'encadrer leur venue : autorisation parentale signée, heure de retour annoncée aux parents et point de rendez-vous pour les récupérer. La vente d'alcool étant interdite aux mineurs, une formule sans alcool est prévue pour les catégories jeunes.",
  },
  {
    q: "Combien de temps faut-il prévoir pour la remise des récompenses ?",
    a: "Comptez quinze à vingt minutes, placées avant le dessert pour que la salle reste attentive. Au-delà d'une trentaine de lauréats, la liste s'annonce à l'avance et chaque passage se limite à un nom, une poignée de main et une photo.",
  },
  {
    q: "Faut-il réserver longtemps à l'avance pour un samedi de juin ?",
    a: "Le samedi soir de mai et de juin part souvent six à huit semaines avant, une fois le calendrier de la ligue connu. Réserver dès la fin du championnat laisse le choix du créneau et permet de caler le nombre de couverts sur les inscriptions réelles.",
  },
  {
    q: "La soirée peut-elle se prolonger après minuit ?",
    a: "Du jeudi au dimanche, le DJ prend le relais à minuit et la piste reste ouverte jusqu'à 5h du matin. Du lundi au mercredi, l'établissement ferme à minuit : le jour choisi pour la soirée détermine donc l'heure de fin.",
  },
];

export default function SoireeClubSportif() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Soirée de fin de saison d'un club sportif : organiser la soirée des licenciés à Paris",
      description:
        "Organiser la soirée de fin de saison d'un club sportif à Paris 8 : calendrier de la ligue, devis au nom de l'association, tarif licenciés et familles, remise des récompenses et formats de 20 à 500 personnes.",
      author: { "@type": "Organization", name: "Prince Palace" },
      publisher: { "@type": "Organization", name: "Prince Palace" },
      mainEntityOfPage: "https://restaurantchampselysees.fr/soiree-club-sportif-paris",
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
        title="Soirée fin de saison club sportif Paris 8 | Prince Palace"
        description="Soirée de fin de saison d'un club sportif à Paris 8 : tarif licenciés et familles, remise des récompenses, bénévoles et formats de 20 à 500 personnes."
        path="/soiree-club-sportif-paris"
        jsonLd={jsonLd}
      />

      <HeroSection
        image={hero}
        alt="Planche à partager et salade servies pour un apéritif de groupe au Prince Palace, avenue des Champs-Élysées"
        priority
      >
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.35em] text-primary text-xs sm:text-sm mb-5">
            Club sportif
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            Soirée de fin de saison : le rendez-vous qui décide de septembre
          </h1>
          <p className="text-base sm:text-lg text-foreground/80 leading-relaxed mb-8">
            Un club ne convoque pas ses troupes, il les rassemble : licenciés, parents, éducateurs
            bénévoles. Trois choses le distinguent d'une soirée d'entreprise — une date fixée par la
            ligue, un budget associatif, des mineurs à raccompagner.
          </p>
          <a
            href={whatsappLink(CLUB_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-button inline-block bg-gradient-gold text-primary-foreground px-8 py-4 font-medium shadow-gold"
          >
            Demander un devis club
          </a>
        </div>
      </HeroSection>

      <article className="container py-20 sm:py-28 max-w-3xl">
        <Reveal>
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            La date ne se choisit pas au mois de janvier
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            La fin de saison ne tombe à une date commune pour personne : elle suit le calendrier de
            la ligue et du district. Un club de football termine ses plateaux en mai et ses finales
            en juin, un club de basket attend la fin des play-offs. Le repas se place après le
            dernier week-end de compétition et avant l'assemblée générale, jamais le soir d'un
            tournoi.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Le samedi soir part souvent six à huit semaines à l'avance, dès que la fin du
            championnat est lisible. Un vendredi tient aussi, à condition d'accepter que les
            catégories les plus jeunes partent avant la fin.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Qui paie : un budget associatif, pas une note de frais
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Un club est rarement une société : c'est une association loi 1901, tenue par un bureau
            élu, dont les recettes viennent des licences, d'une subvention de la mairie et parfois de
            la buvette. Le trésorier qui reçoit la proposition doit la rattacher au budget de
            fonctionnement.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            La facture porte donc le nom de l'association et son SIRET, avec le détail par poste —
            repas, boissons, espace — plutôt qu'un prix global qu'on ne justifie pas devant une
            commission. Et l'acompte se valide en réunion de bureau : son montant et la date limite
            d'annulation connus dès le premier échange évitent trois semaines de va-et-vient.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Quatre arbitrages qui reviennent au bureau
          </h2>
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
            La remise des récompenses tient en vingt minutes
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            C'est le moment que les familles attendent, et celui qui fait déraper le minutage.
          </p>
          <div className="space-y-8">
            {regles.map((item) => (
              <div key={item.title}>
                <h3 className="font-playfair text-xl mb-2 text-primary">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Le mot du président : quatre minutes, pas six
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Une soirée de club supporte un seul discours. Celui qui récapitule la saison match par
            match puis annonce les licences de l'an prochain perd la salle dès la troisième minute.
            Le président tient en trois points : le bilan en une phrase, les remerciements aux
            bénévoles, la date de reprise des entraînements.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Les éducateurs et les parents qui tiennent le club toute l'année sont le vrai public de
            ces remerciements : un partenaire local s'affiche sur un panneau, pas au micro.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Un déroulé calé sur l'heure d'arrivée des familles
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Le lieu reçoit les groupes dès 17h, mais un club ne peut pas demander aux parents
            d'arriver avant la sortie du travail ; le minutage se décale selon le jour retenu.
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
            alt="Cocktail orange servi dans un verre ballon tenu à la main, apéritif d'accueil d'une soirée de fin de saison de club sportif au Prince Palace"
            width={1600}
            height={1200}
            loading="lazy"
            className="rounded-2xl w-full object-cover aspect-[4/3] border border-primary/20"
          />
        </Reveal>

        <Reveal className="mt-14">
          <h2 className="font-playfair text-3xl sm:text-4xl mb-6">
            Trois formats selon le nombre de licenciés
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
            La fin de soirée se prépare comme le reste
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Les licenciés habitent souvent la banlieue et le club n'a pas de budget transport : une
            heure de départ annoncée, un point de rendez-vous pour les taxis et un message groupé
            vers 23h valent mieux qu'une recherche de bus à la sortie. Après 22h, l'entrée se fait
            par le 59 rue de Ponthieu, à rappeler aux retardataires.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Pour une cérémonie élargie, la page de la{" "}
            <Link to="/soiree-remise-de-prix-entreprise-paris" className="text-primary hover:underline">
              remise de prix en entreprise
            </Link>{" "}
            détaille le déroulé. À plusieurs tablées, celle du{" "}
            <Link to="/diner-groupe-restaurant-paris" className="text-primary hover:underline">
              dîner de groupe
            </Link>{" "}
            donne les règles de plan de table ; en formule debout, le{" "}
            <Link to="/cocktail-dinatoire-paris" className="text-primary hover:underline">
              cocktail dînatoire
            </Link>{" "}
            précise les formats. Les volumes au-delà de deux cent cinquante convives sont décrits
            dans la{" "}
            <Link to="/privatisation-restaurant-paris" className="text-primary hover:underline">
              privatisation du restaurant
            </Link>
            . L'adresse : 76 avenue des Champs-Élysées et 59 rue de Ponthieu, 75008 Paris ;
            réservations au {SITE.phone}.
          </p>
        </Reveal>
      </article>

      <section className="container py-20 sm:py-28 border-t border-primary/10">
        <Reveal className="max-w-2xl mb-14">
          <p className="uppercase tracking-[0.3em] text-primary text-xs mb-4">Questions fréquentes</p>
          <h2 className="font-playfair text-3xl sm:text-4xl">
            Soirée de club : vos questions
          </h2>
        </Reveal>
        <Reveal className="max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={i} value={`club-sportif-${i}`} className="border-primary/15">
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
              Le club au complet, une seule adresse
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Discipline, date de fin de championnat, nombre de licenciés : demandez un devis au nom
              de l'association, ou réservez une table pour venir voir la salle avec le bureau.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappLink(CLUB_MESSAGE)}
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
