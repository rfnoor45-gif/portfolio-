// Generates the placeholder cover artwork for each project as WebP.
// These are original brand illustrations, NOT screenshots. Replace them
// with real screenshots by dropping files into public/assets/projects
// and updating src/data/projects.js.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = new URL('../public/assets/projects/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const W = 1600, H = 1000;
const B = '#430107', W2 = '#FFEFEF', A = '#FECD00';

function rand(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

function stars(n, seed, maxR = 1.6, opacity = 0.8) {
  const r = rand(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, rr = r() * maxR + 0.3, o = (r() * opacity + 0.1).toFixed(2);
    out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(2)}" fill="${W2}" opacity="${o}"/>`;
  }
  return out;
}

const grain = `
  <radialGradient id="vig" cx="50%" cy="50%" r="72%"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.75"/></radialGradient>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
  <feColorMatrix values="0 0 0 0 1  0 0 0 0 0.94  0 0 0 0 0.94  0 0 0 0.06 0"/></filter>`;

/* ---------- 01 MAFIA NIGHT ---------- */
function card(x, y, rot, face = false) {
  const w = 190, h = 270;
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="${face ? '#1a0003' : '#22020a'}" stroke="${face ? A : '#6b0c16'}" stroke-opacity="${face ? 0.55 : 0.8}" stroke-width="1.5"/>
    <rect x="${-w / 2 + 12}" y="${-h / 2 + 12}" width="${w - 24}" height="${h - 24}" rx="8" fill="none" stroke="${face ? A : '#7a1320'}" stroke-opacity="${face ? 0.3 : 0.5}"/>
    ${face
      ? `<g fill="${A}" opacity="0.9">
           <path d="M-46 4 C-46 -22 -24 -34 0 -34 C24 -34 46 -22 46 4 C30 0 14 6 0 18 C-14 6 -30 0 -46 4Z"/>
         </g>
         <circle cx="-18" cy="-8" r="7" fill="#1a0003"/><circle cx="18" cy="-8" r="7" fill="#1a0003"/>
         `
      : `<path d="M0 -60 L40 0 L0 60 L-40 0Z" fill="none" stroke="#7a1320" stroke-opacity="0.7"/>
         <path d="M0 -30 L20 0 L0 30 L-20 0Z" fill="#5a0a13" opacity="0.6"/>`}
  </g>`;
}

const mafia = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <radialGradient id="bg" cx="50%" cy="38%" r="75%">
    <stop offset="0" stop-color="#2b0207"/><stop offset="0.55" stop-color="#140003"/><stop offset="1" stop-color="#050001"/>
  </radialGradient>
  <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${W2}" stop-opacity="0.16"/><stop offset="1" stop-color="${W2}" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="pool" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="${B}" stop-opacity="0.9"/><stop offset="1" stop-color="${B}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="hat" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#1c0205"/><stop offset="1" stop-color="#070001"/>
  </linearGradient>
  ${grain}
</defs>
<rect width="100%" height="100%" fill="url(#bg)"/>
<path d="M700 -20 L900 -20 L1180 1000 L420 1000Z" fill="url(#beam)"/>
<ellipse cx="800" cy="790" rx="620" ry="150" fill="url(#pool)"/>
<line x1="0" y1="790" x2="${W}" y2="790" stroke="${A}" stroke-opacity="0.12"/>
${card(470, 690, -14)}${card(1130, 690, 12)}${card(1290, 720, 22)}
<!-- fedora -->
<g transform="translate(800 640)">
  <ellipse cx="0" cy="62" rx="300" ry="54" fill="url(#hat)" stroke="${W2}" stroke-opacity="0.08"/>
  <path d="M-178 58 C-182 -30 -168 -120 -120 -150 C-80 -176 -30 -150 0 -132 C30 -150 80 -176 120 -150 C168 -120 182 -30 178 58 C110 78 -110 78 -178 58Z" fill="url(#hat)" stroke="${W2}" stroke-opacity="0.1"/>
  <path d="M0 -132 C-6 -100 -4 -60 0 -40" fill="none" stroke="#000" stroke-opacity="0.5" stroke-width="3"/>
  <path d="M-180 14 C-110 36 110 36 180 14 L178 58 C110 78 -110 78 -178 58Z" fill="${B}"/>
  <path d="M-180 14 C-110 36 110 36 180 14" fill="none" stroke="${A}" stroke-opacity="0.45" stroke-width="1.5"/>
  <path d="M-150 -100 C-135 -130 -115 -148 -95 -158" fill="none" stroke="${W2}" stroke-opacity="0.18" stroke-width="3" stroke-linecap="round"/>
</g>
${card(800, 800, 0, true)}
${stars(40, 7, 1.1, 0.35)}
<rect width="100%" height="100%" filter="url(#grain)"/>
<rect width="100%" height="100%" fill="url(#vig)"/>
</svg>`;

/* ---------- 02 COMP LAB ---------- */
function circuits(seed) {
  const r = rand(seed);
  let out = '';
  for (let i = 0; i < 46; i++) {
    let x = Math.round(r() * 32) * 50, y = Math.round(r() * 20) * 50;
    let d = `M${x} ${y}`;
    for (let k = 0; k < 3; k++) {
      if (r() > 0.5) x += (r() > 0.5 ? 1 : -1) * 50 * Math.ceil(r() * 4);
      else y += (r() > 0.5 ? 1 : -1) * 50 * Math.ceil(r() * 3);
      d += ` L${x} ${y}`;
    }
    out += `<path d="${d}" fill="none" stroke="${W2}" stroke-opacity="${(0.05 + r() * 0.08).toFixed(2)}" stroke-width="1.5"/>`;
    out += `<circle cx="${x}" cy="${y}" r="4" fill="none" stroke="${A}" stroke-opacity="${(0.2 + r() * 0.4).toFixed(2)}"/>`;
  }
  return out;
}
function pins(cx, cy, size) {
  let out = '';
  const n = 9, step = size / (n + 1);
  for (let i = 1; i <= n; i++) {
    const o = -size / 2 + i * step;
    out += `<rect x="${cx + o - 4}" y="${cy - size / 2 - 34}" width="8" height="30" rx="2" fill="${W2}" opacity="0.25"/>`;
    out += `<rect x="${cx + o - 4}" y="${cy + size / 2 + 4}" width="8" height="30" rx="2" fill="${W2}" opacity="0.25"/>`;
    out += `<rect x="${cx - size / 2 - 34}" y="${cy + o - 4}" width="30" height="8" rx="2" fill="${W2}" opacity="0.25"/>`;
    out += `<rect x="${cx + size / 2 + 4}" y="${cy + o - 4}" width="30" height="8" rx="2" fill="${W2}" opacity="0.25"/>`;
  }
  return out;
}
const comp = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#5a0510"/><stop offset="0.5" stop-color="${B}"/><stop offset="1" stop-color="#210004"/>
  </linearGradient>
  <radialGradient id="glow" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="${A}" stop-opacity="0.22"/><stop offset="1" stop-color="${A}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="chip" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#2a0207"/><stop offset="1" stop-color="#120002"/>
  </linearGradient>
  <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
    <path d="M50 0 L0 0 0 50" fill="none" stroke="${W2}" stroke-opacity="0.04"/>
  </pattern>
  ${grain}
</defs>
<rect width="100%" height="100%" fill="url(#bg)"/>
<rect width="100%" height="100%" fill="url(#grid)"/>
${circuits(42)}
<circle cx="560" cy="500" r="380" fill="url(#glow)"/>
${pins(560, 500, 300)}
<rect x="410" y="350" width="300" height="300" rx="22" fill="url(#chip)" stroke="${A}" stroke-opacity="0.5" stroke-width="1.5"/>
<rect x="450" y="390" width="220" height="220" rx="12" fill="none" stroke="${W2}" stroke-opacity="0.12"/>
<text x="560" y="515" text-anchor="middle" font-family="monospace" font-size="54" font-weight="700" letter-spacing="6" fill="${W2}" opacity="0.92">&lt;/&gt;</text>
<text x="560" y="575" text-anchor="middle" font-family="monospace" font-size="16" letter-spacing="8" fill="${A}" opacity="0.8">LAB</text>
<!-- abstract lesson panel (illustrative, not a screenshot) -->
<g transform="translate(930 250) rotate(-4)">
  <rect width="480" height="520" rx="26" fill="#1a0003" fill-opacity="0.72" stroke="${W2}" stroke-opacity="0.14"/>
  <circle cx="44" cy="44" r="7" fill="${A}" opacity="0.8"/><circle cx="68" cy="44" r="7" fill="${W2}" opacity="0.25"/><circle cx="92" cy="44" r="7" fill="${W2}" opacity="0.25"/>
  <rect x="36" y="96" width="250" height="18" rx="9" fill="${W2}" opacity="0.8"/>
  <rect x="36" y="130" width="380" height="10" rx="5" fill="${W2}" opacity="0.22"/>
  <rect x="36" y="152" width="330" height="10" rx="5" fill="${W2}" opacity="0.22"/>
  <rect x="36" y="196" width="408" height="150" rx="16" fill="${B}" stroke="${A}" stroke-opacity="0.25"/>
  <path d="M70 310 L140 260 L200 290 L270 230 L340 250 L410 214" fill="none" stroke="${A}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>
  <rect x="36" y="374" width="190" height="104" rx="16" fill="${W2}" fill-opacity="0.06" stroke="${W2}" stroke-opacity="0.1"/>
  <rect x="254" y="374" width="190" height="104" rx="16" fill="${W2}" fill-opacity="0.06" stroke="${W2}" stroke-opacity="0.1"/>
  <rect x="60" y="400" width="90" height="10" rx="5" fill="${W2}" opacity="0.5"/><rect x="60" y="424" width="130" height="8" rx="4" fill="${W2}" opacity="0.2"/>
  <rect x="278" y="400" width="90" height="10" rx="5" fill="${A}" opacity="0.6"/><rect x="278" y="424" width="130" height="8" rx="4" fill="${W2}" opacity="0.2"/>
</g>
<rect width="100%" height="100%" filter="url(#grain)"/>
<rect width="100%" height="100%" fill="url(#vig)" opacity="0.8"/>
</svg>`;

/* ---------- 03 ORBIT ---------- */
const orbit = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <radialGradient id="bg" cx="70%" cy="30%" r="90%">
    <stop offset="0" stop-color="#1e0105"/><stop offset="0.6" stop-color="#0b0002"/><stop offset="1" stop-color="#030000"/>
  </radialGradient>
  <radialGradient id="neb" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="${B}" stop-opacity="0.9"/><stop offset="1" stop-color="${B}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="planet" cx="30%" cy="28%" r="80%">
    <stop offset="0" stop-color="#ffd9a6"/><stop offset="0.18" stop-color="#d9773d"/><stop offset="0.45" stop-color="#7a1a12"/><stop offset="0.75" stop-color="#2a0306"/><stop offset="1" stop-color="#0a0001"/>
  </radialGradient>
  <radialGradient id="atmo" cx="50%" cy="50%" r="50%">
    <stop offset="0.9" stop-color="${W2}" stop-opacity="0"/><stop offset="0.925" stop-color="#ffb070" stop-opacity="0.28"/><stop offset="1" stop-color="${B}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="moon" cx="30%" cy="30%" r="80%">
    <stop offset="0" stop-color="${W2}"/><stop offset="0.5" stop-color="#9a7e7e"/><stop offset="1" stop-color="#150204"/>
  </radialGradient>
  <linearGradient id="shade" x1="0.2" y1="0.15" x2="0.85" y2="0.9">
    <stop offset="0.35" stop-color="#000" stop-opacity="0"/><stop offset="0.8" stop-color="#000" stop-opacity="0.85"/><stop offset="1" stop-color="#000" stop-opacity="0.97"/>
  </linearGradient>
  <filter id="soft"><feGaussianBlur stdDeviation="40"/></filter>
  <filter id="bands"><feTurbulence type="fractalNoise" baseFrequency="0.002 0.03" numOctaves="3" seed="4"/>
    <feColorMatrix values="0 0 0 0 0.16  0 0 0 0 0.0  0 0 0 0 0.02  0 0 0 0.9 -0.2"/></filter>
  <clipPath id="pc"><circle cx="1030" cy="560" r="330"/></clipPath>
  ${grain}
</defs>
<rect width="100%" height="100%" fill="url(#bg)"/>
<ellipse cx="420" cy="300" rx="520" ry="240" fill="url(#neb)" filter="url(#soft)" opacity="0.8" transform="rotate(-18 420 300)"/>
${stars(380, 99, 1.4, 0.85)}
${stars(18, 5, 2.6, 0.9)}
<ellipse cx="1030" cy="560" rx="620" ry="120" fill="none" stroke="${W2}" stroke-opacity="0.12" transform="rotate(-14 1030 560)"/>
<circle cx="1030" cy="560" r="330" fill="url(#planet)"/>
<rect x="700" y="230" width="660" height="660" filter="url(#bands)" clip-path="url(#pc)"/>
<circle cx="1030" cy="560" r="330" fill="url(#shade)"/>
<circle cx="1030" cy="560" r="360" fill="url(#atmo)"/>
<path d="M410 712 A620 120 0 0 0 1650 408" transform="rotate(0)" fill="none" stroke="${A}" stroke-opacity="0.35" stroke-width="1.5"/>
<circle cx="380" cy="740" r="46" fill="url(#moon)"/>
<circle cx="380" cy="740" r="2" fill="none"/>
<circle cx="1490" cy="300" r="3" fill="${A}"/>
<circle cx="1490" cy="300" r="14" fill="none" stroke="${A}" stroke-opacity="0.3"/>
<rect width="100%" height="100%" filter="url(#grain)"/>
</svg>`;

const jobs = { 'mafia-night': mafia, 'comp-lab': comp, orbit };
for (const [id, svg] of Object.entries(jobs)) {
  const buf = Buffer.from(svg);
  await sharp(buf).webp({ quality: 82 }).toFile(`${OUT}${id}-cover.webp`);
  await sharp(buf).resize(800).webp({ quality: 78 }).toFile(`${OUT}${id}-cover-800.webp`);
  console.log('wrote', id);
}
