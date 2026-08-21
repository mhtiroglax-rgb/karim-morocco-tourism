/* Design note: Keep the Karim Morocco Tourism editorial system—ivory paper, azurite ink, coral accents, asymmetric magazine rhythm, and generous reading measure. */
import { ArrowLeft, ArrowUpRight, Check, Compass } from "lucide-react";

type TourDetailProps = {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  deck: string;
  duration: string;
  departure: string;
  image: string;
  imageAlt: string;
  coordinates: string;
  place: string;
  description: string;
  highlights: string[];
  days: Array<[string, string, string]>;
  type: string;
  route?: string;
  price?: string;
  programmeTitle?: string;
  programme?: string;
  included?: string[];
};

export default function TourDetail({
  eyebrow,
  title,
  titleAccent,
  deck,
  duration,
  departure,
  image,
  imageAlt,
  coordinates,
  place,
  description,
  highlights,
  days,
  type,
  route,
  price,
  programmeTitle,
  programme,
  included,
}: TourDetailProps) {
  return (
    <div className="chapter-page longform-page">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Karim Morocco Tourism home"><span className="brand-mark" aria-hidden="true"><i /><b /></span><span>KARIM <em>✦</em> MOROCCO<br /><small>TOURISM</small></span></a>
        <a className="menu-trigger chapter-back" href="/"><ArrowLeft size={15} /> BACK TO JOURNAL</a>
      </header>
      <main>
        <section className="chapter-hero longform-hero">
          <div className="chapter-heading"><p className="eyebrow">{eyebrow} <span>Private route</span></p><h1>{title}<br />{titleAccent && <i>{titleAccent}</i>}</h1><p className="chapter-deck">{deck}</p><div className="chapter-byline hero-trip-facts"><span><small>DURÉE</small>{duration}</span><span><small>DÉPART / ARRIVÉE</small>{departure}</span><span><small>TYPE</small>{type}</span></div></div>
          <figure className="chapter-image"><img src={image} alt={imageAlt} /><figcaption><span>{coordinates}</span><span>{place}</span></figcaption></figure>
        </section>
        {programme || programmeTitle ? (
          <section className="longform-section itinerary-long" id="itinerary"><div className="section-rule"><span>Programme / 03</span><div className="topo-line" /><span>↘</span></div><div className="itinerary-heading"><h2>{programmeTitle || "Le déroulement de votre sortie."}</h2>{programme && <p>{programme}</p>}</div>{!programme && <div className="long-itinerary">{days.map(([number, dayTitle, text]) => <article key={number}><span className="day-number">{number}</span><div><h3>{dayTitle}</h3><p>{text}</p></div></article>)}</div>}</section>
        ) : (
          <section className="longform-section itinerary-long" id="itinerary"><div className="section-rule"><span>Déroulement de ce trip / 03</span><div className="topo-line" /><span>↘</span></div><div className="itinerary-heading"><h2>{days.length > 1 ? `${days.length} jours,` : "Une journée,"}<br /><i>jour après jour.</i></h2><p>Tous nos voyages sont personnalisables.<br /><br />Ce voyage privé peut être modulé selon vos dates, vos envies et votre budget.</p></div><div className="long-itinerary">{days.map(([number, dayTitle, text]) => <article key={number}><span className="day-number">{number}</span><div><h3>{number === "01" ? "Départ" : `Étape ${number}`} <i>—</i> {dayTitle}</h3><p>{text}</p></div></article>)}</div></section>
        )}
        <section className="longform-intro"><div className="longform-marker"><Compass size={17} /><span>DESCRIPTION / 01</span></div><div className="longform-prose"><p>{description}</p>{!programme && !programmeTitle && <p>Un itinéraire privé, pensé pour prendre le temps, rencontrer les lieux et garder de la souplesse à chaque étape.</p>}</div></section>
        <section className="longform-section"><div className="section-rule"><span>Apports culturels et moments forts / 02</span><div className="topo-line" /><span>↘</span></div><div className="strengths-layout"><h2>Les temps<br /><i>forts du voyage.</i></h2><div className="strengths-list">{highlights.map((item, index) => <p key={item}><span>{String(index + 1).padStart(2, "0")}</span><Check size={15} />{item}</p>)}</div></div></section>
        {(route || price) && <section className="longform-section route-facts-section"><div className="section-rule"><span>Informations pratiques / 04</span><div className="topo-line" /><span>↘</span></div><div className="route-facts-grid">{route && <div><span className="eyebrow">TRAJET</span><p>{route}</p></div>}{price && <div><span className="eyebrow">PRIX</span><p>{price}</p></div>}</div></section>}
        {included && <section className="longform-section included-section"><div className="section-rule"><span>Ce qui est inclus / 05</span><div className="topo-line" /><span>↘</span></div><div className="strengths-layout"><h2>Votre sortie,<br /><i>en toute sérénité.</i></h2><div className="strengths-list">{included.map((item, index) => <p key={item}><span>{String(index + 1).padStart(2, "0")}</span><Check size={15} />{item}</p>)}</div></div></section>}
        <section className="route-map-section" id="map"><div className="section-rule"><span>La route / 06</span><div className="topo-line" /><span>↘</span></div><div className="route-map-heading"><div><span className="eyebrow">{title}</span><h2>Suivez<br /><i>la route.</i></h2></div><p>Les grandes étapes de votre voyage, à retrouver sur la carte du Maroc.</p></div><div className="route-map-fallback"><p>Carte du circuit à venir.</p><a className="map-external-link" href="#contact">Demander l’itinéraire complet <ArrowUpRight size={15} /></a></div></section>
      </main>
      <footer className="site-footer"><a className="brand" href="/" aria-label="Karim Morocco Tourism home"><span className="brand-mark" aria-hidden="true"><i /><b /></span><span>KARIM <em>✦</em> MOROCCO<br /><small>TOURISM</small></span></a><span>© 2026 Karim Morocco Tourism</span></footer>
    </div>
  );
}
