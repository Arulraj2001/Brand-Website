import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

interface SketchTheme {
  paperBg: string;
  washOne: string;
  washTwo: string;
  accent: string;
  accentSoft: string;
  ink: string;
  muted: string;
  illustrationType: 'search' | 'web' | 'speed' | 'mobile' | 'growth';
}

const THEMES: Record<string, SketchTheme> = {
  seo: {
    paperBg: '#FAF8F4',
    washOne: '#9B59B6',
    washTwo: '#3498DB',
    accent: '#9B59B6',
    accentSoft: '#F3EAF8',
    ink: '#2A2A2A',
    muted: '#5A626A',
    illustrationType: 'search',
  },
  web: {
    paperBg: '#F6FAFD',
    washOne: '#3498DB',
    washTwo: '#1ABC9C',
    accent: '#3498DB',
    accentSoft: '#EBF5FC',
    ink: '#2A2A2A',
    muted: '#5A626A',
    illustrationType: 'web',
  },
  speed: {
    paperBg: '#F5FBF9',
    washOne: '#1ABC9C',
    washTwo: '#F39C12',
    accent: '#1ABC9C',
    accentSoft: '#E7F8F3',
    ink: '#2A2A2A',
    muted: '#5A626A',
    illustrationType: 'speed',
  },
  mobile: {
    paperBg: '#F8F9FD',
    washOne: '#3498DB',
    washTwo: '#9B59B6',
    accent: '#3498DB',
    accentSoft: '#EBF3FA',
    ink: '#2A2A2A',
    muted: '#5A626A',
    illustrationType: 'mobile',
  },
  growth: {
    paperBg: '#FDF9F2',
    washOne: '#F39C12',
    washTwo: '#E74C3C',
    accent: '#F39C12',
    accentSoft: '#FEF3DF',
    ink: '#2A2A2A',
    muted: '#5A626A',
    illustrationType: 'growth',
  },
};

function pickTheme(category: string, title: string): SketchTheme {
  const c = category.toLowerCase();
  const t = title.toLowerCase();
  if (c.includes('speed') || c.includes('upgrade') || t.includes('speed') || t.includes('vitals')) {
    return THEMES.speed;
  }
  if (c.includes('app') || t.includes('mobile') || t.includes('ios')) {
    return THEMES.mobile;
  }
  if (c.includes('ads') || c.includes('sales') || c.includes('ugc') || t.includes('roas')) {
    return THEMES.growth;
  }
  if (c.includes('web')) {
    return THEMES.web;
  }
  return THEMES.seo;
}

function wrapText(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  if (!text) return [];
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = (current + ' ' + word).trim();
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length >= maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && lines.join(' ').length < text.trim().length) {
    lines[lines.length - 1] = lines[lines.length - 1].replace(/[.,;!?-]?$/, '...');
  }
  return lines;
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function renderSketchIllustration(type: SketchTheme['illustrationType'], accent: string, ink: string): string {
  if (type === 'speed') {
    return `
      <g transform="translate(815, 130)">
        <rect x="0" y="0" width="320" height="330" rx="14" fill="#FFFFFF" stroke="${ink}" stroke-width="2.5" />
        <rect x="6" y="6" width="320" height="330" rx="14" fill="none" stroke="${accent}" stroke-width="1.5" stroke-dasharray="6 5" />
        <circle cx="160" cy="145" r="82" fill="none" stroke="#E2E8F0" stroke-width="16" />
        <path d="M90 190 A 82 82 0 1 1 232 186" fill="none" stroke="${accent}" stroke-width="16" stroke-linecap="round" />
        <path d="M160 145 L208 98" stroke="${ink}" stroke-width="5" stroke-linecap="round" />
        <circle cx="160" cy="145" r="9" fill="${ink}" />
        <text x="160" y="255" text-anchor="middle" fill="${ink}" font-family="monospace" font-size="28" font-weight="800">98 / 100</text>
        <text x="160" y="285" text-anchor="middle" fill="${accent}" font-family="sans-serif" font-size="14" font-weight="700">CORE WEB VITALS PASS</text>
      </g>`;
  }

  if (type === 'mobile') {
    return `
      <g transform="translate(855, 115)">
        <rect x="0" y="0" width="230" height="365" rx="24" fill="#FFFFFF" stroke="${ink}" stroke-width="2.5" />
        <rect x="75" y="14" width="80" height="10" rx="5" fill="#E2E8F0" />
        <rect x="22" y="42" width="186" height="82" rx="10" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="2" />
        <rect x="22" y="142" width="186" height="54" rx="8" fill="#FAF8F4" stroke="#CBD5E1" stroke-width="1.5" />
        <rect x="22" y="210" width="86" height="82" rx="8" fill="#FAF8F4" stroke="#CBD5E1" stroke-width="1.5" />
        <rect x="122" y="210" width="86" height="82" rx="8" fill="#FAF8F4" stroke="#CBD5E1" stroke-width="1.5" />
        <path d="M52 252 L76 232 L92 260" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" />
        <rect x="52" y="316" width="126" height="28" rx="8" fill="${ink}" />
      </g>`;
  }

  if (type === 'web') {
    return `
      <g transform="translate(805, 130)">
        <rect x="0" y="0" width="335" height="330" rx="12" fill="#FFFFFF" stroke="${ink}" stroke-width="2.5" />
        <line x1="0" y1="42" x2="335" y2="42" stroke="${ink}" stroke-width="2" />
        <circle cx="22" cy="21" r="6" fill="#E74C3C" />
        <circle cx="42" cy="21" r="6" fill="#F39C12" />
        <circle cx="62" cy="21" r="6" fill="#1ABC9C" />
        <rect x="24" y="64" width="175" height="115" rx="8" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="2" />
        <rect x="214" y="64" width="96" height="50" rx="8" fill="#FAF8F4" stroke="${ink}" stroke-width="1.5" stroke-dasharray="5 4" />
        <rect x="214" y="129" width="96" height="50" rx="8" fill="#FAF8F4" stroke="${ink}" stroke-width="1.5" />
        <rect x="24" y="198" width="286" height="44" rx="8" fill="#FAF8F4" stroke="#CBD5E1" stroke-width="1.5" />
        <rect x="24" y="256" width="136" height="46" rx="8" fill="${ink}" />
        <rect x="174" y="256" width="136" height="46" rx="8" fill="#FFFFFF" stroke="${ink}" stroke-width="2" />
      </g>`;
  }

  if (type === 'growth') {
    return `
      <g transform="translate(815, 128)">
        <rect x="0" y="0" width="320" height="334" rx="14" fill="#FFFFFF" stroke="${ink}" stroke-width="2.5" />
        <path d="M40 60 L280 60 L225 140 L95 140 Z" fill="${accent}" fill-opacity="0.18" stroke="${ink}" stroke-width="2" stroke-linejoin="round" />
        <path d="M98 156 L222 156 L194 226 L126 226 Z" fill="#9B59B6" fill-opacity="0.18" stroke="${ink}" stroke-width="2" stroke-linejoin="round" />
        <rect x="120" y="244" width="80" height="44" rx="8" fill="#1ABC9C" stroke="${ink}" stroke-width="2" />
        <text x="160" y="272" text-anchor="middle" fill="#FFFFFF" font-family="monospace" font-size="16" font-weight="800">ROAS +</text>
      </g>`;
  }

  // Search / SEO / AEO / GEO Sketch Card
  return `
    <g transform="translate(810, 125)">
      <rect x="0" y="0" width="328" height="338" rx="14" fill="#FFFFFF" stroke="${ink}" stroke-width="2.5" />
      <rect x="22" y="24" width="284" height="42" rx="8" fill="#FAF8F4" stroke="${ink}" stroke-width="2" />
      <circle cx="46" cy="45" r="9" fill="none" stroke="${accent}" stroke-width="2.5" />
      <line x1="53" y1="52" x2="60" y2="59" stroke="${accent}" stroke-width="2.5" stroke-linecap="round" />
      <rect x="74" y="39" width="150" height="12" rx="6" fill="#CBD5E1" />
      <rect x="22" y="86" width="284" height="96" rx="10" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="2" stroke-dasharray="6 4" />
      <text x="38" y="114" fill="${accent}" font-family="monospace" font-size="13" font-weight="800">AI + SEARCH CITATION</text>
      <rect x="38" y="128" width="210" height="10" rx="5" fill="${ink}" fill-opacity="0.7" />
      <rect x="38" y="148" width="160" height="10" rx="5" fill="${ink}" fill-opacity="0.35" />
      <path d="M36 286 L96 250 L156 262 L222 214 L290 198" fill="none" stroke="#1ABC9C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="96" cy="250" r="6" fill="#1ABC9C" />
      <circle cx="222" cy="214" r="6" fill="#F39C12" />
      <circle cx="290" cy="198" r="7" fill="${accent}" />
    </g>`;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawTitle = searchParams.get('title') || 'Ostrune Search & Engineering Guide';
  const rawCategory = (searchParams.get('category') || 'SEO').toUpperCase().replace('_', ' ');
  const rawExcerpt =
    searchParams.get('excerpt') || 'Practical blueprints for speed, search rankings, and customer conversions.';
  const rawCity = searchParams.get('city') || 'GLOBAL';

  const theme = pickTheme(rawCategory, rawTitle);
  const titleLines = wrapText(rawTitle, 28, 3);
  const excerptLines = wrapText(rawExcerpt, 52, 2);

  const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="wash1" cx="12%" cy="15%" r="55%">
      <stop offset="0%" stop-color="${theme.washOne}" stop-opacity="0.14" />
      <stop offset="100%" stop-color="${theme.washOne}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="wash2" cx="90%" cy="88%" r="55%">
      <stop offset="0%" stop-color="${theme.washTwo}" stop-opacity="0.16" />
      <stop offset="100%" stop-color="${theme.washTwo}" stop-opacity="0" />
    </radialGradient>
    <pattern id="dotGrid" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="1.25" fill="#7F8C8D" fill-opacity="0.24" />
    </pattern>
    <pattern id="majorGrid" width="120" height="120" patternUnits="userSpaceOnUse">
      <path d="M 120 0 L 0 0 0 120" fill="none" stroke="${theme.accent}" stroke-opacity="0.08" stroke-width="1" />
    </pattern>
  </defs>

  <!-- Textured Warm Sketch Paper Canvas -->
  <rect width="1200" height="630" fill="${theme.paperBg}" />
  <rect width="1200" height="630" fill="url(#wash1)" />
  <rect width="1200" height="630" fill="url(#wash2)" />
  <rect width="1200" height="630" fill="url(#majorGrid)" />
  <rect width="1200" height="630" fill="url(#dotGrid)" />

  <!-- Outer Notebook Border Frame -->
  <rect x="24" y="24" width="1152" height="582" rx="16" fill="none" stroke="${theme.ink}" stroke-width="2.5" />
  <rect x="32" y="32" width="1136" height="566" rx="12" fill="none" stroke="${theme.accent}" stroke-opacity="0.3" stroke-width="1.5" stroke-dasharray="8 6" />

  <!-- TOP HEADER BAR -->
  <rect x="64" y="56" width="210" height="36" rx="8" fill="${theme.accentSoft}" stroke="${theme.accent}" stroke-width="1.8" />
  <text x="169" y="79" text-anchor="middle" fill="${theme.accent}" font-family="monospace" font-size="14" font-weight="800" letter-spacing="1">${escapeXml(rawCategory)}</text>

  <text x="1136" y="79" text-anchor="end" fill="${theme.muted}" font-family="monospace" font-size="14" font-weight="700" letter-spacing="1.2">OSTRUNE FIELD NOTE • ${escapeXml(rawCity.toUpperCase())}</text>

  <!-- LEFT COLUMN CONTENT (Spacious Margin So Text Never Clips) -->
  <g>
    ${titleLines
      .map(
        (line, i) =>
          `<text x="64" y="${168 + i * 58}" fill="${theme.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="44" font-weight="800" letter-spacing="-0.8">${escapeXml(line)}</text>`
      )
      .join('\n    ')}
    <!-- Hand-drawn accent underline -->
    <path d="M 64 ${172 + titleLines.length * 56} Q 260 ${164 + titleLines.length * 56} 470 ${172 + titleLines.length * 56}" fill="none" stroke="${theme.accent}" stroke-width="4" stroke-linecap="round" />
  </g>

  <!-- EXCERPT BLOCK -->
  <g transform="translate(64, ${215 + titleLines.length * 56})">
    ${excerptLines
      .map(
        (line, i) =>
          `<text x="0" y="${i * 30}" fill="${theme.muted}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="21" font-weight="500">${escapeXml(line)}</text>`
      )
      .join('\n    ')}
  </g>

  <!-- RIGHT THIRD ILLUSTRATED SKETCH DIAGRAM -->
  ${renderSketchIllustration(theme.illustrationType, theme.accent, theme.ink)}

  <!-- FOOTER RULE + BRAND SIGNATURE -->
  <line x1="64" y1="532" x2="1136" y2="532" stroke="${theme.ink}" stroke-opacity="0.18" stroke-width="1.5" stroke-dasharray="6 5" />

  <!-- Preserved Ostrune O + Orbit Mark -->
  <g transform="translate(64, 548)">
    <rect x="0" y="0" width="34" height="34" rx="8" fill="#FFFFFF" stroke="${theme.ink}" stroke-width="2" />
    <circle cx="17" cy="17" r="9" fill="none" stroke="${theme.ink}" stroke-width="3" />
    <path d="M7 26 Q16 14 27 8" fill="none" stroke="#F39C12" stroke-width="2.5" stroke-linecap="round" />
    <text x="46" y="23" fill="${theme.ink}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="18" font-weight="800">Ostrune</text>
    <text x="130" y="23" fill="${theme.muted}" font-family="monospace" font-size="13" font-weight="600">• Web, Apps &amp; Search Growth</text>
  </g>

  <text x="1136" y="571" text-anchor="end" fill="#1ABC9C" font-family="monospace" font-size="14" font-weight="800">OSTRUNE.NETLIFY.APP</text>
</svg>
  `.trim();

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
