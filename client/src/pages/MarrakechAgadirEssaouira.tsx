// Style note: Cartographie Sensible long-form — exact supplied French travel copy placed inside Karim Morocco Tourism's editorial chapter system.
import { ArrowLeft, ArrowUpRight, Check, Compass } from "lucide-react";

const highlights = [
  "Une expérience unique lors de ce circuit en traversant des environnements aussi variés et aussi saisissants les uns et les autres.",
  "Découverte des trésors de la ville de Marrakech et de sa région, de sa riche histoire et d’un inestimable héritage culturel et culinaire légué depuis des siècles.",
  "Rencontre de la population quasi berbère du Souss dont Agadir est le chef-lieu.",
  "Découverte de cet arbre endémique qu’est l’arganier, et de la riche agriculture dont jouit cette région, ainsi que certaines spécialités alimentaires propres à la région tel le fameux Amlou.",
  "Visite des vestiges du tremblement de terre à forte magnitude en Agadir Oufella.",
  "Découverte des stations balnéaires en Agadir et sur l’itinéraire telles celles de Taghazout, Imsouane, Sidi Kaouki connues pour la pratique du surf et la plongée sous-marine.",
  "Plonger dans la ville historique d’Essaouira, devenue un havre de paix et un lieu d’inspiration pour artistes peintres, musiciens, ébénistes.",
  "Dépaysement total dans ces environnements inhabituels et ces ambiances exotiques, et complète déconnexion des routines quotidiennes, loin des pollutions du monde moderne.",
  "Détente et ressourcement.",
  "Découverte et approche d’une culture différente.",
  "Rendre éternels ces mémorables moments en photos et en vidéos.",
];

const route = [
  ["01", "MARRAKECH", "Accueil à l’aéroport, transfert vers l’hôtel ou le Riad. Installation, dîner et nuit à Marrakech."],
  ["02", "MARRAKECH", "Journée libre pour découvrir la médina, le palais Bahia, les jardins de la Menara et de l’Agdal, les tombeaux saadiens et la place Jemaa el-Fna."],
  ["03", "MARRAKECH — AGADIR", "Route vers Agadir via Imintanoute et les paysages du Haut Atlas. Découverte de l’arganier, arbre endémique du Sud-Ouest marocain. Nuit à Agadir."],
  ["04", "AGADIR", "Visite du port de pêche, d’Agadir Oufella et des vestiges du séisme de 1960. Découverte de la ville moderne et du souk d’Inezgane. Après-midi libre."],
  ["05", "AGADIR — ESSAOUIRA", "Départ vers Essaouira par Chichaoua ou la route côtière, avec ses stations balnéaires de Taghazout, Imsouane et Sidi Kaouki. Nuit à Essaouira."],
  ["06", "ESSAOUIRA", "Journée libre dans la cité des Alizés : remparts, port de pêche, médina, Mellah, plage et vue sur Mogador. Dîner et nuit à Essaouira."],
  ["07", "ESSAOUIRA — MARRAKECH", "Petit déjeuner et retour à Marrakech. Après-midi libre pour se détendre ou acheter quelques souvenirs. Nuit à Marrakech."],
  ["08", "MARRAKECH — DÉPART", "Temps libre jusqu’au transfert de l’hôtel à l’aéroport."],
];

const included = ["Le transport en véhicule climatisé avec chauffeur privatif parlant français", "Les transferts aéroport/hôtel et hôtel/aéroport", "Hébergement en hôtels/Riads selon leurs disponibilités", "Les repas prévus dans le programme", "La taxe de promotion touristique – La taxe de séjour", "Notre assistance"];

export default function MarrakechAgadirEssaouira() {
  return <div className="chapter-page longform-page">
    <header className="site-header"><a className="brand" href="/" aria-label="Karim Morocco Tourism home"><span className="brand-mark" aria-hidden="true"><i /><b /></span><span>KARIM <em>✦</em> MOROCCO<br /><small>TOURISM</small></span></a><a className="menu-trigger chapter-back" href="/"><ArrowLeft size={15} /> BACK TO JOURNAL</a></header>
    <main>
      <section className="chapter-hero longform-hero"><div className="chapter-heading"><p className="eyebrow">Private circuit / Morocco <span>Field route 02</span></p><h1>Circuit Marrakech,<br /><i>Agadir<br />Et Essaouira.</i></h1><p className="chapter-deck">Découverte de Marrakech, la cité ocre, Agadir et Essaouira en 1 semaine</p><div className="chapter-byline hero-trip-facts"><span><small>DURÉE</small>8 jours / 7 nuits</span><span><small>DÉPART / ARRIVÉE</small>Marrakech / Marrakech</span></div></div><figure className="chapter-image"><img src="/assets/essaouira-circuit-hero.jpg" alt="Le port d'Essaouira et ses bateaux bleus" /><figcaption><span>31° 30′ N / 9° 46′ W</span><span>Essaouira / Morocco</span></figcaption></figure></section>
      <section className="longform-section itinerary-long" id="itinerary"><div className="section-rule"><span>Déroulement de ce trip / 03</span><div className="topo-line" /><span>↘</span></div><div className="itinerary-heading"><h2>Huit jours,<br /><i>jour après jour.</i></h2><p>Tous nos voyages sont personnalisable!<br /><br />Ce voyage est un voyage privé, modulable en fonction de vos préférences, de vos dates d’arrivée et du départ ainsi que de votre budget.</p></div><div className="long-itinerary">{route.map(([number, title, text]) => <article key={number}><span className="day-number">{number}</span><div><h3>Jour {Number(number)} <i>—</i> {title}</h3>{text.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></article>)}</div></section>
      <section className="longform-intro"><div className="longform-marker"><Compass size={17} /><span>DESCRIPTION / 01</span></div><div className="longform-prose"><p>Ce circuit privé de 8 jours / 7 nuits relie Marrakech, Agadir et Essaouira dans un itinéraire équilibré entre patrimoine, nature et littoral. Il offre une découverte des trésors de la ville ocre, des paysages de l’Atlas et de l’arganier, du patrimoine d’Agadir et de l’atmosphère paisible d’Essaouira.</p><p>De la médina de Marrakech aux remparts d’Essaouira, chaque étape mêle culture, rencontres, gastronomie et temps libre. Un voyage modulable, pensé selon vos dates, vos envies et votre budget.</p></div></section>
      <section className="longform-section"><div className="section-rule"><span>Apports culturels et moments forts / 02</span><div className="topo-line" /><span>↘</span></div><div className="strengths-layout"><h2>Marrakech,<br /><i>Agadir<br />Essaouira.</i></h2><div className="strengths-list">{highlights.map((item, index) => <p key={item}><span>{String(index + 1).padStart(2, "0")}</span><Check size={15} />{item}</p>)}</div></div></section>
      <section className="route-map-section" id="map"><div className="section-rule"><span>Déroulement de ce trip / 03</span><div className="topo-line" /><span>↘</span></div><div className="route-map-heading"><div><span className="eyebrow">Circuit Marrakech, Agadir et Essaouira</span><h2>Suivez<br /><i>la route.</i></h2></div><p>De Marrakech à Agadir, puis jusqu’à Essaouira avant le retour vers la ville ocre. Une carte pour situer les grandes étapes du voyage.</p></div><div className="route-map-frame"><iframe title="Carte du circuit Marrakech, Agadir et Essaouira" src="https://www.google.com/maps/d/embed?mid=1OvB_DKdgEcAOPOg2qIT7YcC72EmiJ40&ehbc=2E312F" allowFullScreen /></div><a className="map-external-link" href="https://www.google.com/maps/d/viewer?mid=1OvB_DKdgEcAOPOg2qIT7YcC72EmiJ40&femb=1&ll=0%2C0&z=9" target="_blank" rel="noreferrer">Ouvrir la carte complète <ArrowUpRight size={15} /></a></section>
      <section className="longform-section included-long" id="included"><div className="section-rule"><span>Informations du voyage / 04</span><div className="topo-line" /><span>↘</span></div><div className="included-layout"><h2>Un voyage<br /><i>à votre façon.</i></h2><div className="included-list">{included.map((item) => <p key={item}><Check size={15} />{item}</p>)}</div></div></section>
      <section className="longform-cta"><div><span className="eyebrow light">Karim Morocco Tourism / Your route</span><h2>Trois villes,<br /><i>un voyage.</i></h2><p>Tous nos voyages sont personnalisables. Partagez vos dates, vos envies et le nombre de voyageurs.</p></div><a className="light-link" href="#newsletter">Demander un devis gratuit <ArrowUpRight size={15} /></a></section>
    </main>
  </div>;
}
