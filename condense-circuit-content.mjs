import fs from 'node:fs';

const path = '/home/ubuntu/travel-editorial-magazine/client/src/pages/MarrakechAgadirEssaouira.tsx';
let source = fs.readFileSync(path, 'utf8');

const routeStart = source.indexOf('const route = [');
const routeEnd = source.indexOf('];', routeStart) + 2;
if (routeStart < 0 || routeEnd < 2) throw new Error('Route array not found');
const conciseRoute = `const route = [
  ["01", "MARRAKECH", "Accueil à l’aéroport, transfert vers l’hôtel ou le Riad. Installation, dîner et nuit à Marrakech."],
  ["02", "MARRAKECH", "Journée libre pour découvrir la médina, le palais Bahia, les jardins de la Menara et de l’Agdal, les tombeaux saadiens et la place Jemaa el-Fna."],
  ["03", "MARRAKECH — AGADIR", "Route vers Agadir via Imintanoute et les paysages du Haut Atlas. Découverte de l’arganier, arbre endémique du Sud-Ouest marocain. Nuit à Agadir."],
  ["04", "AGADIR", "Visite du port de pêche, d’Agadir Oufella et des vestiges du séisme de 1960. Découverte de la ville moderne et du souk d’Inezgane. Après-midi libre."],
  ["05", "AGADIR — ESSAOUIRA", "Départ vers Essaouira par Chichaoua ou la route côtière, avec ses stations balnéaires de Taghazout, Imsouane et Sidi Kaouki. Nuit à Essaouira."],
  ["06", "ESSAOUIRA", "Journée libre dans la cité des Alizés : remparts, port de pêche, médina, Mellah, plage et vue sur Mogador. Dîner et nuit à Essaouira."],
  ["07", "ESSAOUIRA — MARRAKECH", "Petit déjeuner et retour à Marrakech. Après-midi libre pour se détendre ou acheter quelques souvenirs. Nuit à Marrakech."],
  ["08", "MARRAKECH — DÉPART", "Temps libre jusqu’au transfert de l’hôtel à l’aéroport."],
];`;
source = source.slice(0, routeStart) + conciseRoute + source.slice(routeEnd);

const descriptionStart = source.indexOf('      <section className="longform-intro"');
const descriptionEnd = source.indexOf('</section>', descriptionStart) + '</section>'.length;
if (descriptionStart < 0 || descriptionEnd < 0) throw new Error('Description section not found');
const conciseDescription = `      <section className="longform-intro"><div className="longform-marker"><Compass size={17} /><span>DESCRIPTION / 01</span></div><div className="longform-prose"><p>Ce circuit privé de 8 jours / 7 nuits relie Marrakech, Agadir et Essaouira dans un itinéraire équilibré entre patrimoine, nature et littoral. Il offre une découverte des trésors de la ville ocre, des paysages de l’Atlas et de l’arganier, du patrimoine d’Agadir et de l’atmosphère paisible d’Essaouira.</p><p>De la médina de Marrakech aux remparts d’Essaouira, chaque étape mêle culture, rencontres, gastronomie et temps libre. Un voyage modulable, pensé selon vos dates, vos envies et votre budget.</p></div></section>`;
source = source.slice(0, descriptionStart) + conciseDescription + source.slice(descriptionEnd);

fs.writeFileSync(path, source);
