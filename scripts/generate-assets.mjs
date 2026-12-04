import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const postersDir = path.join(root, 'public', 'posters');
const screensDir = path.join(root, 'public', 'screens');

fs.mkdirSync(postersDir, { recursive: true });
fs.mkdirSync(screensDir, { recursive: true });

function makePosterSvg({ title, subtitle, badge, bgTop, bgBottom, accent = '#FFC20E', illustration = 'bus' }) {
  const busGraphic = `
    <g transform="translate(360, 175)">
      <ellipse cx="140" cy="148" rx="130" ry="16" fill="#061332" opacity="0.3"/>
      <rect x="20" y="25" width="230" height="105" rx="22" fill="#FFC20E" stroke="#0B1F4B" stroke-width="6"/>
      <path d="M235 60 H270 Q285 60 285 78 V115 Q285 130 268 130 H235 Z" fill="#FFC20E" stroke="#0B1F4B" stroke-width="6"/>
      <rect x="24" y="88" width="256" height="12" fill="#0B1F4B"/>
      <rect x="44" y="42" width="44" height="36" rx="8" fill="#E0F2FE" stroke="#0B1F4B" stroke-width="4"/>
      <rect x="102" y="42" width="44" height="36" rx="8" fill="#E0F2FE" stroke="#0B1F4B" stroke-width="4"/>
      <rect x="160" y="42" width="44" height="36" rx="8" fill="#E0F2FE" stroke="#0B1F4B" stroke-width="4"/>
      <circle cx="80" cy="132" r="22" fill="#0B1F4B"/>
      <circle cx="80" cy="132" r="10" fill="#E2E8F0"/>
      <circle cx="222" cy="132" r="22" fill="#0B1F4B"/>
      <circle cx="222" cy="132" r="10" fill="#E2E8F0"/>
    </g>
  `;

  const qrGraphic = `
    <g transform="translate(430, 150)">
      <rect x="0" y="0" width="140" height="140" rx="24" fill="#FFFFFF" stroke="#FFC20E" stroke-width="5"/>
      <rect x="22" y="22" width="34" height="34" rx="6" fill="none" stroke="#0B1F4B" stroke-width="6"/>
      <rect x="84" y="22" width="34" height="34" rx="6" fill="none" stroke="#0B1F4B" stroke-width="6"/>
      <rect x="22" y="84" width="34" height="34" rx="6" fill="none" stroke="#0B1F4B" stroke-width="6"/>
      <rect x="76" y="76" width="16" height="16" fill="#0B1F4B"/>
      <rect x="100" y="96" width="18" height="22" fill="#10B981"/>
      <line x1="12" y1="70" x2="128" y2="70" stroke="#10B981" stroke-width="4"/>
    </g>
  `;

  const bellGraphic = `
    <g transform="translate(420, 145)">
      <circle cx="80" cy="70" r="68" fill="#FFC20E" opacity="0.2"/>
      <circle cx="80" cy="70" r="48" fill="#FFC20E"/>
      <path d="M80 42 C66 42 58 53 58 66 V82 L50 92 H110 L102 82 V66 C102 53 94 42 80 42 Z" fill="#0B1F4B"/>
      <circle cx="80" cy="99" r="7" fill="#0B1F4B"/>
    </g>
  `;

  const sosGraphic = `
    <g transform="translate(420, 145)">
      <circle cx="80" cy="70" r="72" fill="#EF4444" opacity="0.22"/>
      <circle cx="80" cy="70" r="50" fill="#EF4444" stroke="#FFFFFF" stroke-width="5"/>
      <text x="80" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="30" font-weight="bold" fill="#FFFFFF">SOS</text>
    </g>
  `;

  const artwork =
    illustration === 'qr'
      ? qrGraphic
      : illustration === 'bell'
        ? bellGraphic
        : illustration === 'sos'
          ? sosGraphic
          : busGraphic;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgTop}"/>
        <stop offset="100%" stop-color="${bgBottom}"/>
      </linearGradient>
    </defs>
    <rect width="960" height="540" fill="url(#bg)"/>
    <circle cx="830" cy="95" r="140" fill="${accent}" opacity="0.14"/>
    <circle cx="120" cy="460" r="170" fill="#38BDF8" opacity="0.14"/>
    <path d="M0 430 Q260 365 510 415 T960 390 L960 540 L0 540 Z" fill="#061332" opacity="0.55"/>
    ${artwork}
    <rect x="48" y="44" width="230" height="36" rx="18" fill="${accent}"/>
    <text x="163" y="67" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#0B1F4B">${badge.replace(/&/g, '&amp;')}</text>
    <text x="48" y="445" font-family="Arial, sans-serif" font-size="34" font-weight="bold" fill="#FFFFFF">${title.replace(/&/g, '&amp;')}</text>
    <text x="48" y="485" font-family="Arial, sans-serif" font-size="18" fill="#CBE7FF">${subtitle.replace(/&/g, '&amp;')}</text>
  </svg>`;
}

const posters = [
  {
    file: 'hero-bus.webp',
    badge: 'HERO LOOP • 8-10s',
    title: 'Morning School Bus Route',
    subtitle: 'Sunlit neighborhood pickup with live GPS tracking',
    bgTop: '#0B1F4B',
    bgBottom: '#1E40AF',
    illustration: 'bus',
  },
  {
    file: 'step1-driver-start.webp',
    badge: 'STEP 01 • DRIVER APP',
    title: 'Driver Starts the Trip',
    subtitle: 'One-tap trip activation & live GPS sharing',
    bgTop: '#0B1F4B',
    bgBottom: '#0369A1',
    illustration: 'bus',
  },
  {
    file: 'step2-qr-scan.webp',
    badge: 'STEP 02 • QR BOARDING',
    title: 'Child Scans QR Badge',
    subtitle: 'Instant boarding verification at the bus doorway',
    bgTop: '#064E3B',
    bgBottom: '#0B1F4B',
    illustration: 'qr',
  },
  {
    file: 'step3-parent-alert.webp',
    badge: 'STEP 03 • PARENT ALERT',
    title: 'Parent Notified Instantly',
    subtitle: 'Aarav boarded Bus #14 • Live ETA active',
    bgTop: '#1E3A8A',
    bgBottom: '#0B1F4B',
    illustration: 'bell',
  },
  {
    file: 'step4-safe-dropoff.webp',
    badge: 'STEP 04 • SAFE ARRIVAL',
    title: 'Safe School Gate Drop-Off',
    subtitle: 'Closing QR scan confirms safe disembarkation',
    bgTop: '#0B1F4B',
    bgBottom: '#0F766E',
    illustration: 'bus',
  },
  {
    file: 'parent-notification.webp',
    badge: 'PARENT SPOTLIGHT',
    title: 'Peace of Mind Every Morning',
    subtitle: 'Live map & instant boarding confirmation',
    bgTop: '#132D6B',
    bgBottom: '#0284C7',
    illustration: 'bell',
  },
  {
    file: 'driver-qr-scan.webp',
    badge: 'DRIVER SPOTLIGHT',
    title: 'Sub-Second QR Check-In',
    subtitle: 'Zero paper lists • Automatic attendance sync',
    bgTop: '#0B1F4B',
    bgBottom: '#047857',
    illustration: 'qr',
  },
  {
    file: 'safety-sos.webp',
    badge: 'SAFETY & SOS PROTOCOL',
    title: 'Instant Principal Escalation',
    subtitle: 'Geofence, overspeed & one-tap SOS readiness',
    bgTop: '#450A0A',
    bgBottom: '#0B1F4B',
    illustration: 'sos',
  },
  {
    file: 'cta-sunset-arrival.webp',
    badge: 'FINAL CTA • SUNSET GATE',
    title: 'Safe Return at Sunset',
    subtitle: 'Connecting Principals, Parents & Drivers daily',
    bgTop: '#7C2D12',
    bgBottom: '#061332',
    illustration: 'bus',
  },
];

function makeScreenSvg({ roleTitle, accentColor, cards }) {
  const cardBlocks = cards
    .map(
      (c, i) => `
    <g transform="translate(28, ${185 + i * 150})">
      <rect width="394" height="126" rx="22" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
      <circle cx="38" cy="46" r="18" fill="${accentColor}"/>
      <text x="70" y="44" font-family="Arial, sans-serif" font-size="19" font-weight="bold" fill="#0B1F4B">${c.title.replace(/&/g, '&amp;')}</text>
      <text x="70" y="72" font-family="Arial, sans-serif" font-size="14" fill="#475569">${c.line1.replace(/&/g, '&amp;')}</text>
      <text x="70" y="96" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#0284C7">${c.line2.replace(/&/g, '&amp;')}</text>
    </g>
  `,
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="450" height="800" viewBox="0 0 450 800">
    <rect width="450" height="800" fill="#F4F9FF"/>
    <rect width="450" height="156" fill="#0B1F4B"/>
    <circle cx="390" cy="40" r="70" fill="#FFC20E" opacity="0.16"/>
    <text x="28" y="64" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFC20E">KIDROUTE MOBILE PREVIEW</text>
    <text x="28" y="106" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#FFFFFF">${roleTitle}</text>
    <text x="28" y="134" font-family="Arial, sans-serif" font-size="13" fill="#BAE6FD">Replace in /public/screens/ with real app screenshot</text>
    ${cardBlocks}
    <rect x="28" y="660" width="394" height="96" rx="22" fill="#0B1F4B"/>
    <text x="52" y="702" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#FFC20E">Geoapify Live Route Engine</text>
    <text x="52" y="728" font-family="Arial, sans-serif" font-size="13" fill="#E0F2FE">All telemetry, QR scans &amp; alerts synced in real time</text>
  </svg>`;
}

const screens = [
  {
    file: 'principal.webp',
    roleTitle: 'Principal Overview',
    accentColor: '#0B1F4B',
    cards: [
      { title: 'Active Buses: 14 / 14', line1: 'All morning routes running on time', line2: '99.4% punctuality today' },
      { title: 'Student QR Attendance', line1: '512 boarded • 0 unverified gaps', line2: 'Live roster updated' },
      { title: 'Safety & Alert Monitor', line1: 'Geofence, speed & SOS clear', line2: 'Reports ready for export' },
    ],
  },
  {
    file: 'parent.webp',
    roleTitle: 'Parent Live Tracker',
    accentColor: '#FFC20E',
    cards: [
      { title: 'Aarav boarded Bus #14', line1: 'Scanned at Oakwood Park • 07:42 AM', line2: 'Arriving at school in 9 mins' },
      { title: 'Pickup Pin: Oakwood Gate', line1: 'Morning & afternoon stops synced', line2: 'Manage pickup location' },
      { title: 'Geofence Proximity', line1: 'Alerts set at 500m radius', line2: 'Instant push notifications ON' },
    ],
  },
  {
    file: 'driver.webp',
    roleTitle: 'Driver Trip Companion',
    accentColor: '#0284C7',
    cards: [
      { title: 'Route #14 — In Progress', line1: 'Next Stop: Maple Cross Avenue', line2: 'Live GPS broadcasting' },
      { title: 'Quick QR Student Scan', line1: 'Tap to scan boarding & drop-off', line2: '15 / 15 students verified' },
      { title: 'One-Tap SOS Ready', line1: 'Direct emergency ping to Principal', line2: 'Clear route guidance active' },
    ],
  },
];

for (const p of posters) {
  const svg = makePosterSvg(p);
  await sharp(Buffer.from(svg)).webp({ quality: 86 }).toFile(path.join(postersDir, p.file));
}

for (const s of screens) {
  const svg = makeScreenSvg(s);
  await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(path.join(screensDir, s.file));
}

console.log(`Generated ${posters.length} WebP posters and ${screens.length} WebP screen placeholders.`);
