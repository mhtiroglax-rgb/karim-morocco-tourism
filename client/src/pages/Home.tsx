// Style note: Cartographie Sensible — asymmetrical magazine composition, serif headlines, topographic dividers, tactile editorial cards.
import { ArrowUpRight, Compass, Crown, Mail, MapPin, UsersRound } from "lucide-react";

const images = {
  heroMarrakech: "/assets/marrakech-souk.jpg",
  heroEssaouira: "/assets/essaouira-fort.jpg",
  heroRiad: "/assets/morocco-riad.jpg",
  lisbon: "/assets/atlas-lisbon-street.jpg",
  kyoto: "/assets/atlas-kyoto-ritual.jpg",
  coast: "/assets/atlas-coast-hotel.jpg",
};

function SectionRule({ label }: { label: string }) {
  return <div className="section-rule"><span>{label}</span><div className="topo-line" /><span>↘</span></div>;
}

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A journal for the curious traveller <span>— Vol. 04</span></p>
          <h1>Go somewhere<br /><i>with a story.</i></h1>
          <p className="hero-intro">Thoughtful routes, independent stays and the people who make a place worth remembering.</p>
          <a className="text-link" href="#journal">Read the latest dispatch <ArrowUpRight size={15} /></a>
        </div>
        <div className="hero-image-wrap hero-image-stack">
          <figure className="hero-stack-card hero-stack-card-main"><img src={images.heroMarrakech} alt="Souks de Marrakech et minaret de la Koutoubia" /><figcaption><span>31° 37′ N / 7° 59′ W</span><span>Marrakech, Morocco</span></figcaption></figure>
          <figure className="hero-stack-card hero-stack-card-mid"><img src={images.heroEssaouira} alt="Forteresse et bateaux bleus à Essaouira" /><figcaption><span>31° 30′ N / 9° 46′ W</span><span>Essaouira, Morocco</span></figcaption></figure>
          <figure className="hero-stack-card hero-stack-card-back"><img src={images.heroRiad} alt="Cour intérieure d'un riad marocain" /><figcaption><span>31° 38′ N / 8° 00′ W</span><span>Morocco / Field note</span></figcaption></figure>
        </div>
        <div className="hero-stamp"><Compass size={20} /><span>Field notes<br />since 2018</span></div>
      </section>

      <section className="manifesto" id="about">
        <p className="eyebrow">Our point of view</p>
        <div className="manifesto-copy"><p>We believe the best journeys are built from <em>small discoveries</em> — a bakery before the crowds, a room with a story, a conversation that changes the map.</p><a className="circle-link" href="#journal" aria-label="Explore the journal">↘</a></div>
      </section>

      <section className="tour-options" id="tour-options">
        <div className="section-rule"><span>Choose your way / Morocco</span><div className="topo-line" /><span>↘</span></div>
        <div className="tour-options-heading"><p className="eyebrow">Two ways to see more</p><h2>Find your<br /><i>way in.</i></h2><p>Travel with a small group and a shared sense of discovery, or let us shape a private route for one to three curious travellers.</p></div>
        <div className="tour-option-grid">
          <a className="tour-option tour-option-group" href="#newsletter">
            <div className="tour-option-top"><span className="tour-option-icon"><UsersRound size={22} /></span><span className="tour-option-number">01 / GROUP</span></div>
            <h3>Group<br /><i>Journeys</i></h3>
            <p>Meet Morocco on a considered route with a small circle of travellers. Shared mornings, local tables and the right amount of room to wander.</p>
            <div className="tour-option-meta"><span>Curated departures</span><span>Request dates <ArrowUpRight size={15} /></span></div>
          </a>
          <a className="tour-option tour-option-vip" href="#newsletter">
            <div className="tour-option-top"><span className="tour-option-icon"><Crown size={22} /></span><span className="tour-option-number">02 / PRIVATE</span></div>
            <h3>VIP<br /><i>Morocco</i></h3>
            <p>A private journey for one to three people, shaped around your pace — from the medina at first light to a night beneath the desert stars.</p>
            <div className="tour-option-meta"><span>1 — 3 travellers</span><span>Shape my route <ArrowUpRight size={15} /></span></div>
          </a>
        </div>
      </section>

      <section className="journal-section" id="journal">
        <SectionRule label="Nos idées de voyage au Maroc / 01" />
        <div className="section-heading"><h2>Nos idées<br /><i>de voyage au Maroc.</i></h2><p>Explorez une sélection de circuits, road trips et itinéraires pour découvrir le vrai Maroc.</p></div>
        <div className="feature-grid">
          <a className="feature-card feature-card-tall" href="/lisbon">
            <div className="card-image"><img src="/assets/marrakech-menara.jpg" alt="La Menara à Marrakech au coucher du soleil" /><span className="card-index">01</span></div>
            <div className="card-meta"><span>Private circuit</span><span>14 days / 13 nights</span></div>
            <h3>The Authentic Morocco Circuit</h3><p>Imperial cities, desert silence and the long roads between — shaped for one to three curious travellers.</p><span className="arrow-link">Explore the circuit <ArrowUpRight size={15} /></span>
          </a>
          <a className="feature-card feature-card-offset" href="/marrakech-agadir-essaouira">
            <div className="card-image"><img src="/assets/essaouira-circuit-hero.jpg" alt="Le port d'Essaouira et ses bateaux bleus" /><span className="card-index">02</span></div>
            <div className="card-meta"><span>Private circuit</span><span>8 days / 7 nights</span></div>
            <h3>Circuit Marrakech, Agadir Et Essaouira</h3><p>Three cities, two coasts and a slower way into Morocco.</p><span className="arrow-link">Explore the circuit <ArrowUpRight size={15} /></span>
          </a>
          <a className="feature-card feature-card-tall" href="/grand-sud-maroc">
            <div className="card-image"><img src="/assets/grand-sud-circuit-hero.jpg" alt="Kasbah et oasis du Grand Sud marocain" /><span className="card-index">03</span></div>
            <div className="card-meta"><span>Private circuit</span><span>8 jours / 7 nuits</span></div>
            <h3>Circuit le grand sud du Maroc</h3><p>Des kasbahs, des vallées et des horizons désertiques sur une boucle pensée depuis Marrakech.</p><span className="arrow-link">Découvrir le circuit <ArrowUpRight size={15} /></span>
          </a>
          <a className="feature-card feature-card-offset" href="/raid-4x4-maroc">
            <div className="card-image"><img src="/assets/raid-4x4-desert.png" alt="Véhicules 4×4 dans le désert marocain" /><span className="card-index">04</span></div>
            <div className="card-meta"><span>Private circuit</span><span>8 jours / 7 nuits</span></div>
            <h3>Raid 4×4 Maroc, la boucle fabuleuse</h3><p>Un itinéraire privé pour traverser les grands paysages du Maroc au rythme de la piste.</p><span className="arrow-link">Découvrir le raid <ArrowUpRight size={15} /></span>
          </a>
        </div>
      </section>

      <section className="excursions-section" id="excursions"><SectionRule label="Day escapes / Morocco" /><div className="section-heading"><h2>Excursions<br /><i>& activités à la journée.</i></h2><p>Les plus beaux sites du Maroc, le temps d’une journée.</p></div><div className="excursion-grid"><a className="excursion-card" href="/excursion-casablanca"><div className="card-image"><img src="/assets/casablanca-excursion.jpg" alt="Mosquée Hassan-II à Casablanca vue entre les immeubles" /><span className="card-index">01</span></div><div className="card-meta"><span>1 journée</span><span>Casablanca</span></div><h3>Excursions à la découverte de Casablanca en une journée</h3><p>Type: Excursion privée<br />Débute à: Casablanca</p><span className="arrow-link">Voir l’excursion <ArrowUpRight size={15} /></span></a><a className="excursion-card" href="/quad-marrakech"><div className="card-image"><img src="/assets/marrakech-quad-hero.jpg" alt="Balade en quad dans la palmeraie de Marrakech" /><span className="card-index">02</span></div><div className="card-meta"><span>Demi-journée</span><span>Marrakech</span></div><h3>Balade en quad dans la palmeraie de Marrakech</h3><p>Type: Excursion privée<br />Débute à: Marrakech</p><span className="arrow-link">Voir l’excursion <ArrowUpRight size={15} /></span></a><a className="excursion-card" href="/randonnee-toubkal"><div className="card-image"><img src="/assets/randonnee-toubkal-hero.jpg" alt="Groupe de randonneurs au sommet du Toubkal enneigé" /><span className="card-index">03</span></div><div className="card-meta"><span>2 jours - 1 nuit</span><span>Marrakech</span></div><h3>Randonnée Toubkal en 2 jours depuis Marrakech</h3><p>Type: Excursion privée<br />Débute à: Marrakech</p><span className="arrow-link">Voir l’excursion <ArrowUpRight size={15} /></span></a><a className="excursion-card" href="/excursion-agadir"><div className="card-image"><img src="/assets/agadir-camel-beach.jpg" alt="Dromadaires sur la plage d’Agadir" /><span className="card-index">04</span></div><div className="card-meta"><span>1 journée</span><span>Agadir</span></div><h3>Excursion privée à Agadir pendant une journée avec plusieurs activités</h3><p>Type: Excursion privée<br />Débute à: Agadir</p><span className="arrow-link">Voir l’excursion <ArrowUpRight size={15} /></span></a></div></section>

      <section className="azurite-feature">
        <div className="azurite-copy"><p className="eyebrow light">The place to stay / 02</p><h2>A room is<br /><i>a point of view.</i></h2><p>We look for hotels with a sense of place — the kind that make you want to leave the itinerary at the door.</p><a className="light-link" href="#journal">See our hotel notes <ArrowUpRight size={15} /></a></div>
        <div className="azurite-image"><img src={images.coast} alt="Whitewashed coastal hotel in Naxos" /><div className="image-caption light-caption"><span>37° 06′ N / 25° 22′ E</span><span>Naxos, Greece</span></div></div>
      </section>

      <section className="newsletter" id="newsletter">
        <span className="newsletter-coordinate">FIELD NOTE / 04 · 41° 23′ N / 2° 10′ E</span>
        <div className="newsletter-paper">
        <div className="newsletter-icon"><Mail size={20} /></div>
        <p className="eyebrow">A note from the road <span>every other Thursday</span></p><h2>Keep a little<br /><i>room for elsewhere.</i></h2>
        <p>One considered dispatch every other Thursday. No noise, just places worth going.</p>
        <form onSubmit={(e) => e.preventDefault()}><input aria-label="Email address" type="email" placeholder="Your email address" /><button type="submit">Subscribe <ArrowUpRight size={15} /></button></form>
        <span className="newsletter-postmark">KARIM<br />MOROCCO<br /><small>Tourism archive</small></span>
        </div>
      </section>

      <footer className="site-footer"><div className="footer-brand"><span className="brand-mark" aria-hidden="true"><i /><b /></span><strong>KARIM MOROCCO TOURISM</strong><p>Stories and routes from Morocco.</p></div><div className="footer-links"><a href="#journal">Journal</a><a href="#about">About</a><a href="#newsletter">Newsletter</a></div><div className="footer-location"><MapPin size={15} /> Based between the city and the sea<br /><small>© 2026 Karim Morocco Tourism</small></div></footer>
    </div>
  );
}
