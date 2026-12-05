import type { Film } from '../data/types';

// Original poster illustrations for the demo's 8 fictional films — abstract,
// geometric motifs (never photographic or copied artwork) so the booking
// flow has something that actually reads as a "real" poster instead of a
// flat gradient with the title typed on top.

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mix(hex: string, target: [number, number, number], t: number): string {
  const [r, g, b] = hexToRgb(hex);
  const [tr, tg, tb] = target;
  const m = (a: number, b2: number) => Math.round(a + (b2 - a) * t);
  return `rgb(${m(r, tr)}, ${m(g, tg)}, ${m(b, tb)})`;
}

const darken = (hex: string, t: number) => mix(hex, [0, 0, 0], t);
const lighten = (hex: string, t: number) => mix(hex, [255, 255, 255], t);

function Motif({ id, accent }: { id: string; accent: string }) {
  const light = lighten(accent, 0.55);
  const dim = darken(accent, 0.35);

  switch (id) {
    case 'phare':
      return (
        <g opacity={0.9}>
          <path d="M0 430 Q100 414 200 430 T400 430 V600 H0 Z" fill={dim} opacity={0.6} />
          <path d="M0 455 Q100 440 200 455 T400 455 V600 H0 Z" fill={darken(accent, 0.55)} opacity={0.7} />
          <circle cx="200" cy="150" r="90" fill={light} opacity={0.12} />
          <polygon points="185,150 215,150 206,330 194,330" fill={light} opacity={0.9} />
          <polygon points="178,330 222,330 228,355 172,355" fill={dim} />
          <rect x="183" y="178" width="34" height="26" fill={darken(accent, 0.6)} />
          <polygon points="183,178 200,160 217,178" fill={dim} />
          <path d="M217 190 L300 165 M217 190 L300 215" stroke={light} strokeWidth="2" opacity={0.5} />
          <path d="M183 190 L100 165 M183 190 L100 215" stroke={light} strokeWidth="2" opacity={0.5} />
        </g>
      );
    case 'nebuleuse':
      return (
        <g opacity={0.95}>
          <circle cx="200" cy="260" r="150" fill="none" stroke={light} strokeWidth="1" opacity={0.25} />
          <circle cx="200" cy="260" r="110" fill="none" stroke={light} strokeWidth="1" opacity={0.3} />
          <ellipse cx="200" cy="260" rx="170" ry="60" fill={light} opacity={0.15} transform="rotate(-18 200 260)" />
          <ellipse cx="200" cy="260" rx="120" ry="40" fill={light} opacity={0.2} transform="rotate(-18 200 260)" />
          {[
            [90, 120], [310, 150], [130, 400], [280, 420], [200, 100], [60, 300], [340, 310],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={i % 3 === 0 ? 2.4 : 1.4} fill={light} opacity={0.85} />
          ))}
          <circle cx="200" cy="260" r="18" fill={light} opacity={0.9} />
        </g>
      );
    case 'rire-jaune':
      return (
        <g opacity={0.95}>
          <path d="M200 70 L110 420 L290 420 Z" fill={light} opacity={0.1} />
          <ellipse cx="200" cy="420" rx="95" ry="16" fill={light} opacity={0.18} />
          <ellipse cx="200" cy="358" rx="17" ry="23" fill="none" stroke={light} strokeWidth="2.5" opacity={0.85} />
          <path d="M187 350 h26 M187 360 h26 M187 370 h26" stroke={light} strokeWidth="1.5" opacity={0.6} />
          <rect x="196" y="381" width="8" height="54" fill={light} opacity={0.85} />
          <path d="M172 440 h56 l-8 12 h-40 Z" fill={light} opacity={0.85} />
        </g>
      );
    case 'insoumises':
      return (
        <g opacity={0.95}>
          <rect x="40" y="340" width="320" height="130" fill={dim} opacity={0.6} />
          {[90, 170, 250, 330].map((x, i) => (
            <rect key={i} x={x - 10} y={240} width="20" height="110" fill={dim} opacity={0.7} />
          ))}
          {[90, 170, 250, 330].map((x, i) => (
            <path key={i} d={`M${x} 240 q10 -40 -5 -70`} stroke={light} strokeWidth="3" fill="none" opacity={0.3} />
          ))}
          {[140, 200, 260].map((x, i) => (
            <g key={i}>
              <rect x={x - 6} y={300} width="12" height="60" fill={light} opacity={0.85} />
              <circle cx={x} cy={292} r="10" fill={light} opacity={0.85} />
            </g>
          ))}
        </g>
      );
    case 'vertige-bleu':
      return (
        <g opacity={0.95}>
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M0 ${120 + i * 80} Q100 ${100 + i * 80} 200 ${120 + i * 80} T400 ${120 + i * 80}`}
              stroke={light}
              strokeWidth="1.5"
              fill="none"
              opacity={0.22}
            />
          ))}
          <ellipse cx="200" cy="300" rx="46" ry="60" fill="none" stroke={light} strokeWidth="3" opacity={0.85} />
          <circle cx="200" cy="285" r="16" fill={light} opacity={0.3} />
          {[
            [160, 420], [230, 450], [190, 480], [250, 400], [140, 460],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={3 + (i % 2) * 2} fill={light} opacity={0.5} />
          ))}
        </g>
      );
    case 'nuit-tanger':
      return (
        <g opacity={0.95}>
          <circle cx="320" cy="110" r="34" fill={light} opacity={0.85} />
          <circle cx="308" cy="100" r="34" fill={darken(accent, 0.55)} />
          <path d="M120 600 L120 380 Q160 320 200 380 L200 600 Z" fill={dim} opacity={0.75} />
          <path d="M240 600 L240 420 Q260 390 280 420 L280 600 Z" fill={dim} opacity={0.6} />
          <path d="M150 460 L150 600 M170 460 L170 600" stroke={darken(accent, 0.6)} strokeWidth="2" opacity={0.6} />
          <ellipse cx="160" cy="530" rx="26" ry="40" fill={darken(accent, 0.7)} opacity={0.9} />
          <ellipse cx="230" cy="540" rx="24" ry="38" fill={darken(accent, 0.7)} opacity={0.9} />
        </g>
      );
    case 'horizon-perdu':
      return (
        <g opacity={0.95}>
          <path d="M0 360 L80 260 L140 340 L210 220 L280 330 L340 250 L400 320 V600 H0 Z" fill={dim} opacity={0.7} />
          <path d="M0 420 L100 340 L180 420 L260 350 L400 410 V600 H0 Z" fill={darken(accent, 0.55)} opacity={0.75} />
          <g transform="translate(200 165)">
            <circle r="38" fill="none" stroke={light} strokeWidth="2" opacity={0.85} />
            <path d="M0 -30 L0 30 M-30 0 L30 0" stroke={light} strokeWidth="1" opacity={0.5} />
            <polygon points="0,-24 6,0 0,24 -6,0" fill={light} opacity={0.9} />
          </g>
        </g>
      );
    case 'mecanique-coeur':
      return (
        <g opacity={0.95}>
          <path
            d="M200 230 C160 180 90 190 90 250 C90 310 150 350 200 400 C250 350 310 310 310 250 C310 190 240 180 200 230 Z"
            fill="none"
            stroke={light}
            strokeWidth="3"
            opacity={0.85}
          />
          <circle cx="200" cy="265" r="34" fill="none" stroke={light} strokeWidth="2" opacity={0.7} />
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2;
            const x1 = 200 + Math.cos(a) * 34;
            const y1 = 265 + Math.sin(a) * 34;
            const x2 = 200 + Math.cos(a) * 42;
            const y2 = 265 + Math.sin(a) * 42;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={light} strokeWidth="2" opacity={0.7} />;
          })}
          <line x1="200" y1="265" x2="200" y2="240" stroke={light} strokeWidth="2" opacity={0.9} />
          <line x1="200" y1="265" x2="218" y2="265" stroke={light} strokeWidth="2" opacity={0.9} />
        </g>
      );
    default:
      return null;
  }
}

export default function Poster({ film, className }: { film: Film; className?: string }) {
  const accent = film.accent_tone;
  const base = darken(accent, 0.82);
  const mid = darken(accent, 0.55);
  const gradId = `pg-${film.id}`;
  const grainId = `pn-${film.id}`;
  const lines = film.poster_text.split('\n');

  return (
    <svg
      viewBox="0 0 400 600"
      className={className}
      style={{ width: '100%', height: '100%', display: 'block' }}
      role="img"
      aria-label={`Affiche de ${film.title}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={darken(accent, 0.25)} />
          <stop offset="55%" stopColor={mid} />
          <stop offset="100%" stopColor={base} />
        </linearGradient>
        <filter id={grainId}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="noise" />
          <feColorMatrix in="noise" type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.06" />
          </feComponentTransfer>
          <feComposite operator="over" in2="SourceGraphic" />
        </filter>
      </defs>

      <rect width="400" height="600" fill={`url(#${gradId})`} />
      <Motif id={film.id} accent={accent} />

      {/* vignette */}
      <rect width="400" height="600" fill="url(#vignette)" opacity={0.5} />
      <radialGradient id="vignette" cx="50%" cy="38%" r="75%">
        <stop offset="60%" stopColor="black" stopOpacity="0" />
        <stop offset="100%" stopColor="black" stopOpacity="0.55" />
      </radialGradient>

      {/* film grain */}
      <rect width="400" height="600" filter={`url(#${grainId})`} opacity={0.5} />

      {/* rating badge */}
      <g transform="translate(18 18)">
        <rect width={film.rating.length * 7.5 + 18} height="22" rx="11" fill="rgba(0,0,0,0.45)" stroke="rgba(255,255,255,0.35)" />
        <text x={(film.rating.length * 7.5 + 18) / 2} y="15" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="10" letterSpacing="1" fill="rgba(255,255,255,0.9)">
          {film.rating.toUpperCase()}
        </text>
      </g>

      {/* title */}
      <text
        x="200"
        y={210 - (lines.length - 1) * 21}
        textAnchor="middle"
        fontFamily="'Instrument Serif', Georgia, serif"
        fontSize="40"
        fill="rgba(255,255,255,0.97)"
        style={{ filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.55))' }}
      >
        {lines.map((line, i) => (
          <tspan key={i} x="200" dy={i === 0 ? 0 : 42}>
            {line}
          </tspan>
        ))}
      </text>
      <line x1="170" y1={225 - (lines.length - 1) * 21 + lines.length * 42} x2="230" y2={225 - (lines.length - 1) * 21 + lines.length * 42} stroke={lighten(accent, 0.6)} strokeWidth="1.5" opacity={0.8} />

      {/* bottom: genre + tagline */}
      <text x="200" y="545" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="9" letterSpacing="2" fill="rgba(255,255,255,0.65)">
        {film.genres.join(' · ').toUpperCase()}
      </text>
      <text x="200" y="572" textAnchor="middle" fontFamily="'Instrument Serif', Georgia, serif" fontStyle="italic" fontSize="13.5" fill="rgba(255,255,255,0.75)">
        {film.tagline.length > 42 ? `${film.tagline.slice(0, 40)}…` : film.tagline}
      </text>

      {/* frame */}
      <rect x="1" y="1" width="398" height="598" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
    </svg>
  );
}
