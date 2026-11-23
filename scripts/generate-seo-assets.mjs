import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
const logo = 'src/components/img/ogeobubu-logo-removebg-preview.png';
for (const [name, size] of [['favicon.png',32], ['apple-touch-icon.png',180], ['icon-192.png',192], ['icon-512.png',512]]) {
  await sharp(logo).resize(size, size, { fit: 'contain', background: '#0a1224' }).flatten({ background: '#0a1224' }).png().toFile(`public/${name}`);
}
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#0a1224"/><rect x="72" y="94" width="8" height="442" fill="#b8f56a"/><g font-family="Arial, sans-serif"><text x="120" y="190" font-size="30" fill="#b8f56a">LAGOS, NIGERIA · WORKING WORLDWIDE</text><text x="120" y="300" font-size="86" font-weight="bold" fill="#ecf2ff">Oge Obubu</text><text x="120" y="385" font-size="40" fill="#ecf2ff">Senior Full-Stack &amp; Frontend Engineer</text><text x="120" y="460" font-size="26" fill="#b6c3da">React · React Native · TypeScript · Node.js</text><text x="120" y="515" font-size="26" fill="#b6c3da">Available for select projects</text></g></svg>`;
await sharp(Buffer.from(svg)).png().toFile('public/og-image.png');
await writeFile('public/manifest.webmanifest', JSON.stringify({ name: 'Oge Obubu — Software Engineer', short_name: 'Oge Obubu', start_url: '/', scope: '/', display: 'browser', background_color: '#0a1224', theme_color: '#0a1224', icons: [192,512].map(size => ({ src: `/icon-${size}.png`, sizes: `${size}x${size}`, type: 'image/png', purpose: 'any' })) }, null, 2) + '\n');
