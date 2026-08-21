import fs from 'node:fs';

const path = '/home/ubuntu/travel-editorial-magazine/client/src/pages/MarrakechAgadirEssaouira.tsx';
const source = fs.readFileSync(path, 'utf8');
const mapStart = source.indexOf('      <section className="route-map-section"');
const mapEnd = source.indexOf('</section>', mapStart) + '</section>'.length;
const includedStart = source.indexOf('      <section className="longform-section included-long"');
if (mapStart < 0 || mapEnd < 0 || includedStart < 0) throw new Error('Expected page sections were not found');
const mapSection = source.slice(mapStart, mapEnd);
const withoutMap = source.slice(0, mapStart) + source.slice(mapEnd).replace(/^\n/, '');
const newIncludedStart = withoutMap.indexOf('      <section className="longform-section included-long"');
const reordered = withoutMap.slice(0, newIncludedStart) + mapSection + '\n' + withoutMap.slice(newIncludedStart);
fs.writeFileSync(path, reordered);
