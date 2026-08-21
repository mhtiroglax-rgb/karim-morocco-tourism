import fs from 'node:fs';

const path = '/home/ubuntu/travel-editorial-magazine/client/src/pages/MarrakechAgadirEssaouira.tsx';
const source = fs.readFileSync(path, 'utf8');
const itineraryStart = source.indexOf('      <section className="longform-section itinerary-long"');
const itineraryEnd = source.indexOf('</section>', itineraryStart) + '</section>'.length;
const descriptionStart = source.indexOf('      <section className="longform-intro"');
if (itineraryStart < 0 || itineraryEnd < 0 || descriptionStart < 0) throw new Error('Expected itinerary or description section not found');
const itinerary = source.slice(itineraryStart, itineraryEnd);
const withoutItinerary = source.slice(0, itineraryStart) + source.slice(itineraryEnd).replace(/^\n/, '');
const nextDescriptionStart = withoutItinerary.indexOf('      <section className="longform-intro"');
const reordered = withoutItinerary.slice(0, nextDescriptionStart) + itinerary + '\n' + withoutItinerary.slice(nextDescriptionStart);
fs.writeFileSync(path, reordered);
