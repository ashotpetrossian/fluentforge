/**
 * Editorial flat-vector Concept Scene illustrations for all 16 canonical SCENE_KEYS.
 * Uses strictly the FluentForge editorial palette (#FAF8F4, #FFFFFF, #E7E2D8, #141923,
 * #556070, #3B4CCA, #E15241, #15803D, #1D4ED8, #D97706) — clean geometric design, no cartoons.
 */
import type { ReactNode } from 'react';
import type { SceneKey } from '@fluentforge/curriculum';
import { SCENE_LABELS } from './labels';

export { SCENE_LABELS };

const PALETTE = {
  paper: '#FAF8F4',
  white: '#FFFFFF',
  border: '#E7E2D8',
  ink: '#141923',
  muted: '#556070',
  indigo: '#3B4CCA',
  coral: '#E15241',
  emerald: '#15803D',
  cobalt: '#1D4ED8',
  amber: '#D97706',
} as const;

function renderSceneArtwork(scene: SceneKey): ReactNode {
  switch (scene) {
    case 'office_desk':
      return (
        <g>
          {/* Soft architectural backdrop block */}
          <rect x="18" y="16" width="204" height="88" rx="8" fill={PALETTE.white} stroke={PALETTE.border} strokeWidth="1.5" />
          {/* Desk surface */}
          <rect x="14" y="102" width="212" height="8" rx="3" fill={PALETTE.ink} />
          <rect x="28" y="110" width="8" height="22" fill={PALETTE.muted} />
          <rect x="204" y="110" width="8" height="22" fill={PALETTE.muted} />
          {/* Monitor */}
          <rect x="74" y="30" width="92" height="58" rx="5" fill={PALETTE.ink} />
          <rect x="80" y="36" width="80" height="46" rx="2" fill={PALETTE.paper} />
          <rect x="114" y="88" width="12" height="10" fill={PALETTE.muted} />
          <rect x="102" y="97" width="36" height="5" rx="2" fill={PALETTE.muted} />
          {/* Dashboard bars on screen */}
          <rect x="88" y="64" width="10" height="12" rx="1.5" fill={PALETTE.border} />
          <rect x="102" y="56" width="10" height="20" rx="1.5" fill={PALETTE.cobalt} />
          <rect x="116" y="48" width="10" height="28" rx="1.5" fill={PALETTE.indigo} />
          <rect x="130" y="42" width="10" height="34" rx="1.5" fill={PALETTE.emerald} />
          <rect x="144" y="50" width="10" height="26" rx="1.5" fill={PALETTE.amber} />
          <line x1="86" y1="42" x2="112" y2="42" stroke={PALETTE.muted} strokeWidth="2" strokeLinecap="round" />
          {/* Minimalist desk lamp */}
          <path d="M36 102 L36 62 L56 44" fill="none" stroke={PALETTE.ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M48 40 L66 48 L56 54 Z" fill={PALETTE.amber} />
          {/* Notebook & coffee mug */}
          <rect x="178" y="84" width="22" height="18" rx="3" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="2" />
          <path d="M200 88 C207 88 207 98 200 98" fill="none" stroke={PALETTE.ink} strokeWidth="2" />
          <rect x="182" y="88" width="14" height="4" rx="1" fill={PALETTE.coral} opacity="0.85" />
          <rect x="44" y="94" width="24" height="8" rx="1.5" fill={PALETTE.indigo} />
          <line x1="48" y1="98" x2="64" y2="98" stroke={PALETTE.white} strokeWidth="1.5" />
        </g>
      );

    case 'video_call':
      return (
        <g>
          {/* Laptop frame */}
          <rect x="26" y="16" width="188" height="100" rx="8" fill={PALETTE.ink} />
          <rect x="34" y="24" width="172" height="84" rx="4" fill={PALETTE.white} />
          {/* Base lip */}
          <path d="M14 116 L226 116 L218 124 L22 124 Z" fill={PALETTE.muted} />
          {/* Primary speaker tile */}
          <rect x="40" y="30" width="100" height="58" rx="4" fill={PALETTE.paper} stroke={PALETTE.indigo} strokeWidth="2" />
          <circle cx="90" cy="52" r="11" fill={PALETTE.indigo} />
          <path d="M70 86 C70 72 110 72 110 86 Z" fill={PALETTE.indigo} opacity="0.85" />
          <circle cx="48" cy="38" r="3" fill={PALETTE.emerald} />
          {/* Two secondary participant tiles */}
          <rect x="146" y="30" width="54" height="27" rx="3" fill={PALETTE.paper} stroke={PALETTE.border} strokeWidth="1.5" />
          <circle cx="173" cy="40" r="5.5" fill={PALETTE.cobalt} />
          <path d="M162 56 C162 49 184 49 184 56 Z" fill={PALETTE.cobalt} opacity="0.85" />

          <rect x="146" y="61" width="54" height="27" rx="3" fill={PALETTE.paper} stroke={PALETTE.border} strokeWidth="1.5" />
          <circle cx="173" cy="71" r="5.5" fill={PALETTE.amber} />
          <path d="M162 87 C162 80 184 80 184 87 Z" fill={PALETTE.amber} opacity="0.85" />
          {/* Control dock */}
          <rect x="74" y="94" width="92" height="10" rx="5" fill={PALETTE.paper} stroke={PALETTE.border} strokeWidth="1" />
          <circle cx="96" cy="99" r="3" fill={PALETTE.ink} />
          <circle cx="112" cy="99" r="3" fill={PALETTE.indigo} />
          <circle cx="128" cy="99" r="3" fill={PALETTE.emerald} />
          <rect x="140" y="96" width="14" height="6" rx="3" fill={PALETTE.coral} />
        </g>
      );

    case 'warehouse':
      return (
        <g>
          {/* Roof truss */}
          <path d="M18 36 L120 14 L222 36" fill="none" stroke={PALETTE.ink} strokeWidth="3" strokeLinejoin="round" />
          <line x1="18" y1="36" x2="222" y2="36" stroke={PALETTE.border} strokeWidth="2" />
          {/* Floor line */}
          <line x1="14" y1="122" x2="226" y2="122" stroke={PALETTE.ink} strokeWidth="3" strokeLinecap="round" />
          {/* Steel racking uprights & beams */}
          <rect x="30" y="42" width="5" height="80" fill={PALETTE.muted} />
          <rect x="116" y="42" width="5" height="80" fill={PALETTE.muted} />
          <rect x="204" y="42" width="5" height="80" fill={PALETTE.muted} />
          <rect x="30" y="80" width="179" height="4" fill={PALETTE.indigo} />
          <rect x="30" y="54" width="179" height="4" fill={PALETTE.indigo} />
          {/* Packages on top & middle bays */}
          <rect x="42" y="34" width="26" height="20" rx="2" fill={PALETTE.amber} opacity="0.85" stroke={PALETTE.ink} strokeWidth="1.5" />
          <rect x="74" y="38" width="32" height="16" rx="2" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="1.5" />
          <rect x="130" y="34" width="30" height="20" rx="2" fill={PALETTE.amber} opacity="0.7" stroke={PALETTE.ink} strokeWidth="1.5" />
          <rect x="166" y="36" width="28" height="18" rx="2" fill={PALETTE.cobalt} opacity="0.85" stroke={PALETTE.ink} strokeWidth="1.5" />
          {/* Lower shelf cartons */}
          <rect x="42" y="60" width="32" height="20" rx="2" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="1.5" />
          <line x1="48" y1="67" x2="62" y2="67" stroke={PALETTE.muted} strokeWidth="2" />
          <rect x="80" y="62" width="28" height="18" rx="2" fill={PALETTE.emerald} opacity="0.85" stroke={PALETTE.ink} strokeWidth="1.5" />
          <rect x="130" y="58" width="36" height="22" rx="2" fill={PALETTE.amber} opacity="0.85" stroke={PALETTE.ink} strokeWidth="1.5" />
          <rect x="172" y="62" width="24" height="18" rx="2" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="1.5" />
          {/* Ground pallet & labeled parcel */}
          <rect x="44" y="114" width="60" height="8" fill={PALETTE.muted} />
          <rect x="50" y="92" width="48" height="22" rx="2" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="2" />
          <rect x="56" y="98" width="16" height="6" rx="1" fill={PALETTE.coral} />
          <rect x="136" y="90" width="54" height="32" rx="3" fill={PALETTE.indigo} opacity="0.14" stroke={PALETTE.indigo} strokeWidth="1.5" />
          <path d="M154 106 L160 112 L173 99" fill="none" stroke={PALETTE.emerald} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'cafe':
      return (
        <g>
          {/* Minimalist menu board */}
          <rect x="26" y="20" width="70" height="46" rx="4" fill={PALETTE.ink} />
          <line x1="36" y1="32" x2="68" y2="32" stroke={PALETTE.amber} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="36" y1="43" x2="84" y2="43" stroke={PALETTE.paper} strokeWidth="2" strokeLinecap="round" opacity="0.8" />
          <line x1="36" y1="53" x2="76" y2="53" stroke={PALETTE.paper} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          {/* Pendant lights */}
          <line x1="150" y1="8" x2="150" y2="28" stroke={PALETTE.muted} strokeWidth="2" />
          <path d="M138 28 L162 28 L156 38 L144 38 Z" fill={PALETTE.amber} />
          <line x1="196" y1="8" x2="196" y2="24" stroke={PALETTE.muted} strokeWidth="2" />
          <path d="M186 24 L206 24 L201 33 L191 33 Z" fill={PALETTE.coral} />
          {/* Counter surface */}
          <rect x="16" y="100" width="208" height="10" rx="3" fill={PALETTE.ink} />
          <rect x="24" y="110" width="192" height="18" fill={PALETTE.border} />
          {/* Ceramic cup + saucer */}
          <ellipse cx="144" cy="99" rx="28" ry="4" fill={PALETTE.muted} />
          <path d="M122 68 L166 68 L161 97 L127 97 Z" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M165 73 C176 73 176 89 163 89" fill="none" stroke={PALETTE.ink} strokeWidth="2.2" />
          <rect x="128" y="75" width="32" height="5" rx="2" fill={PALETTE.indigo} opacity="0.2" />
          {/* Crisp steam arcs */}
          <path d="M136 60 C132 54 140 50 136 44" fill="none" stroke={PALETTE.amber} strokeWidth="2" strokeLinecap="round" />
          <path d="M148 58 C144 52 152 48 148 42" fill="none" stroke={PALETTE.coral} strokeWidth="2" strokeLinecap="round" />
          {/* Pour-over carafe */}
          <path d="M58 70 L78 70 L86 100 L50 100 Z" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="2" strokeLinejoin="round" />
          <path d="M53 86 L83 86 L86 100 L50 100 Z" fill={PALETTE.amber} opacity="0.65" />
          <polygon points="56,60 80,60 72,70 64,70" fill={PALETTE.indigo} />
        </g>
      );

    case 'airport':
      return (
        <g>
          {/* Panoramic glass window */}
          <rect x="16" y="16" width="208" height="92" rx="6" fill={PALETTE.white} stroke={PALETTE.border} strokeWidth="1.5" />
          <line x1="84" y1="16" x2="84" y2="108" stroke={PALETTE.border} strokeWidth="1.5" />
          <line x1="156" y1="16" x2="156" y2="108" stroke={PALETTE.border} strokeWidth="1.5" />
          {/* Horizon runway */}
          <line x1="16" y1="90" x2="224" y2="90" stroke={PALETTE.muted} strokeWidth="1.5" strokeDasharray="6 5" />
          {/* Minimalist ascending aircraft */}
          <g transform="translate(124 44) rotate(-14)">
            <path d="M0 10 L56 4 L66 8 L56 14 L0 16 Z" fill={PALETTE.indigo} />
            <polygon points="18,10 38,-6 44,-6 32,10" fill={PALETTE.cobalt} />
            <polygon points="4,10 12,0 16,0 12,10" fill={PALETTE.coral} />
          </g>
          {/* Departure board */}
          <rect x="26" y="28" width="52" height="50" rx="4" fill={PALETTE.ink} />
          <rect x="32" y="34" width="22" height="5" rx="1" fill={PALETTE.amber} />
          <rect x="32" y="45" width="38" height="4" rx="1" fill={PALETTE.paper} opacity="0.85" />
          <rect x="32" y="54" width="34" height="4" rx="1" fill={PALETTE.emerald} />
          <rect x="32" y="63" width="38" height="4" rx="1" fill={PALETTE.paper} opacity="0.65" />
          {/* Terminal floor + carry-on bag */}
          <line x1="12" y1="122" x2="228" y2="122" stroke={PALETTE.ink} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="174" y="88" width="24" height="30" rx="4" fill={PALETTE.cobalt} stroke={PALETTE.ink} strokeWidth="2" />
          <path d="M181 88 L181 78 L191 78 L191 88" fill="none" stroke={PALETTE.ink} strokeWidth="2" />
          <circle cx="179" cy="120" r="2.5" fill={PALETTE.ink} />
          <circle cx="193" cy="120" r="2.5" fill={PALETTE.ink} />
        </g>
      );

    case 'mountain_trail':
      return (
        <g>
          {/* Warm sky disc */}
          <circle cx="182" cy="38" r="14" fill={PALETTE.amber} opacity="0.85" />
          {/* Far alpine range */}
          <polygon points="14,116 68,42 118,116" fill={PALETTE.border} />
          <polygon points="94,116 154,32 224,116" fill={PALETTE.indigo} opacity="0.22" />
          {/* Primary foreground peak */}
          <polygon points="50,122 124,28 196,122" fill={PALETTE.indigo} />
          <polygon points="124,28 106,52 120,46 130,54 142,52" fill={PALETTE.white} />
          {/* Rolling emerald foothills */}
          <path d="M12 126 Q72 86 134 114 T228 110 L228 130 L12 130 Z" fill={PALETTE.emerald} opacity="0.88" />
          {/* Winding editorial trail line */}
          <path d="M36 128 C78 118 86 106 118 104 C144 102 152 94 172 90" fill="none" stroke={PALETTE.paper} strokeWidth="3.5" strokeLinecap="round" strokeDasharray="7 5" />
          {/* Geometric pines & signpost */}
          <polygon points="40,108 48,88 56,108" fill={PALETTE.ink} />
          <polygon points="196,108 205,84 214,108" fill={PALETTE.ink} />
          <line x1="166" y1="84" x2="166" y2="108" stroke={PALETTE.ink} strokeWidth="2.5" />
          <polygon points="166,85 184,85 188,89 184,93 166,93" fill={PALETTE.coral} />
        </g>
      );

    case 'bookshelf':
      return (
        <g>
          {/* Shelf backing */}
          <rect x="24" y="18" width="192" height="104" rx="6" fill={PALETTE.white} stroke={PALETTE.border} strokeWidth="1.5" />
          {/* Two horizontal shelves */}
          <rect x="24" y="66" width="192" height="6" fill={PALETTE.ink} />
          <rect x="24" y="116" width="192" height="6" fill={PALETTE.ink} />
          {/* Top row volumes */}
          <rect x="38" y="28" width="14" height="38" rx="2" fill={PALETTE.indigo} />
          <rect x="54" y="34" width="12" height="32" rx="2" fill={PALETTE.cobalt} />
          <rect x="68" y="26" width="16" height="40" rx="2" fill={PALETTE.coral} />
          <line x1="72" y1="34" x2="80" y2="34" stroke={PALETTE.white} strokeWidth="2" />
          <rect x="86" y="32" width="14" height="34" rx="2" fill={PALETTE.amber} />
          <g transform="translate(106 31) rotate(12)">
            <rect x="0" y="0" width="13" height="35" rx="2" fill={PALETTE.emerald} />
          </g>
          {/* Small framed card on top right */}
          <rect x="150" y="30" width="48" height="36" rx="3" fill={PALETTE.paper} stroke={PALETTE.border} strokeWidth="1.5" />
          <circle cx="174" cy="48" r="9" fill={PALETTE.indigo} opacity="0.2" />
          <circle cx="174" cy="48" r="4" fill={PALETTE.indigo} />
          {/* Bottom row volumes & horizontal stack */}
          <rect x="38" y="80" width="15" height="36" rx="2" fill={PALETTE.emerald} />
          <rect x="55" y="76" width="14" height="40" rx="2" fill={PALETTE.ink} />
          <rect x="71" y="84" width="12" height="32" rx="2" fill={PALETTE.amber} />
          {/* Horizontal book stack */}
          <rect x="108" y="104" width="66" height="12" rx="2" fill={PALETTE.indigo} />
          <rect x="114" y="92" width="54" height="12" rx="2" fill={PALETTE.paper} stroke={PALETTE.ink} strokeWidth="1.5" />
          <rect x="120" y="82" width="42" height="10" rx="2" fill={PALETTE.coral} />
          {/* Bookend */}
          <path d="M188 116 L188 86 L202 116 Z" fill={PALETTE.muted} />
        </g>
      );

    case 'classroom':
      return (
        <g>
          {/* Seminar whiteboard */}
          <rect x="30" y="16" width="180" height="72" rx="5" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="2.5" />
          {/* Diagram inside board: 3 connected grammar/timeline nodes */}
          <line x1="54" y1="48" x2="186" y2="48" stroke={PALETTE.border} strokeWidth="3" strokeLinecap="round" />
          <circle cx="64" cy="48" r="9" fill={PALETTE.cobalt} />
          <circle cx="120" cy="48" r="11" fill={PALETTE.indigo} />
          <circle cx="176" cy="48" r="9" fill={PALETTE.emerald} />
          <line x1="50" y1="70" x2="104" y2="70" stroke={PALETTE.muted} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="120" y1="70" x2="184" y2="70" stroke={PALETTE.amber} strokeWidth="2.5" strokeLinecap="round" />
          {/* Board marker tray */}
          <rect x="92" y="88" width="56" height="5" rx="2" fill={PALETTE.muted} />
          <rect x="100" y="85" width="14" height="3" rx="1" fill={PALETTE.coral} />
          <rect x="120" y="85" width="14" height="3" rx="1" fill={PALETTE.indigo} />
          {/* Lectern & desk silhouettes */}
          <path d="M40 100 L72 96 L68 124 L44 124 Z" fill={PALETTE.ink} />
          <rect x="100" y="106" width="44" height="6" rx="2" fill={PALETTE.muted} />
          <rect x="108" y="112" width="4" height="14" fill={PALETTE.border} />
          <rect x="132" y="112" width="4" height="14" fill={PALETTE.border} />
          <rect x="158" y="106" width="44" height="6" rx="2" fill={PALETTE.muted} />
          <rect x="166" y="112" width="4" height="14" fill={PALETTE.border} />
          <rect x="190" y="112" width="4" height="14" fill={PALETTE.border} />
        </g>
      );

    case 'chart_up':
      return (
        <g>
          {/* Card frame */}
          <rect x="20" y="14" width="200" height="112" rx="8" fill={PALETTE.white} stroke={PALETTE.border} strokeWidth="1.5" />
          {/* Subtle gridlines */}
          <line x1="40" y1="40" x2="204" y2="40" stroke={PALETTE.border} strokeWidth="1" />
          <line x1="40" y1="64" x2="204" y2="64" stroke={PALETTE.border} strokeWidth="1" />
          <line x1="40" y1="88" x2="204" y2="88" stroke={PALETTE.border} strokeWidth="1" />
          {/* Axes */}
          <line x1="40" y1="28" x2="40" y2="108" stroke={PALETTE.ink} strokeWidth="2" />
          <line x1="40" y1="108" x2="204" y2="108" stroke={PALETTE.ink} strokeWidth="2" />
          {/* Soft area fill */}
          <polygon points="48,100 84,86 122,74 156,52 192,34 192,108 48,108" fill={PALETTE.emerald} opacity="0.14" />
          {/* Trend polyline */}
          <polyline points="48,100 84,86 122,74 156,52 192,34" fill="none" stroke={PALETTE.emerald} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Milestone points */}
          <circle cx="48" cy="100" r="4" fill={PALETTE.white} stroke={PALETTE.emerald} strokeWidth="2.5" />
          <circle cx="84" cy="86" r="4" fill={PALETTE.white} stroke={PALETTE.emerald} strokeWidth="2.5" />
          <circle cx="122" cy="74" r="4" fill={PALETTE.white} stroke={PALETTE.indigo} strokeWidth="2.5" />
          <circle cx="156" cy="52" r="4.5" fill={PALETTE.white} stroke={PALETTE.indigo} strokeWidth="2.5" />
          <circle cx="192" cy="34" r="5.5" fill={PALETTE.emerald} />
          {/* KPI badge */}
          <rect x="52" y="24" width="54" height="18" rx="9" fill={PALETTE.indigo} />
          <line x1="62" y1="33" x2="96" y2="33" stroke={PALETTE.white} strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'handshake':
      return (
        <g>
          {/* Calm circular emblem backdrop */}
          <circle cx="120" cy="70" r="52" fill={PALETTE.white} stroke={PALETTE.border} strokeWidth="2" />
          {/* Radiating agreement ticks */}
          <line x1="120" y1="24" x2="120" y2="32" stroke={PALETTE.amber} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="94" y1="30" x2="99" y2="36" stroke={PALETTE.amber} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="146" y1="30" x2="141" y2="36" stroke={PALETTE.amber} strokeWidth="2.5" strokeLinecap="round" />
          {/* Left sleeve (Indigo) */}
          <polygon points="18,48 76,62 68,92 18,86" fill={PALETTE.indigo} />
          <rect x="64" y="59" width="12" height="34" rx="2" transform="rotate(14 70 76)" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="1.5" />
          {/* Right sleeve (Cobalt) */}
          <polygon points="222,48 164,62 172,92 222,86" fill={PALETTE.cobalt} />
          <rect x="164" y="59" width="12" height="34" rx="2" transform="rotate(-14 170 76)" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="1.5" />
          {/* Geometric interlocking hands */}
          <path d="M74 64 L110 58 L138 74 L126 94 L82 88 Z" fill={PALETTE.paper} stroke={PALETTE.ink} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M166 64 L130 56 L104 72 L114 92 L158 88 Z" fill={PALETTE.amber} opacity="0.25" stroke={PALETTE.ink} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="106" y1="78" x2="124" y2="82" stroke={PALETTE.ink} strokeWidth="2" strokeLinecap="round" />
          <line x1="110" y1="85" x2="126" y2="88" stroke={PALETTE.ink} strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'shopping_cart':
      return (
        <g>
          {/* Track floor */}
          <line x1="24" y1="120" x2="216" y2="120" stroke={PALETTE.border} strokeWidth="3" strokeLinecap="round" />
          {/* Stacked parcels inside cart */}
          <rect x="80" y="34" width="38" height="34" rx="3" fill={PALETTE.amber} opacity="0.85" stroke={PALETTE.ink} strokeWidth="2" />
          <rect x="122" y="42" width="34" height="26" rx="3" fill={PALETTE.indigo} stroke={PALETTE.ink} strokeWidth="2" />
          {/* Cart wire basket */}
          <path d="M40 34 L62 34 L76 92 L176 92 L188 52 L68 52" fill="none" stroke={PALETTE.ink} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="72" y1="72" x2="181" y2="72" stroke={PALETTE.muted} strokeWidth="1.8" />
          <line x1="104" y1="52" x2="108" y2="92" stroke={PALETTE.muted} strokeWidth="1.8" />
          <line x1="142" y1="52" x2="140" y2="92" stroke={PALETTE.muted} strokeWidth="1.8" />
          {/* Wheels */}
          <circle cx="92" cy="110" r="9" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="3" />
          <circle cx="92" cy="110" r="3" fill={PALETTE.indigo} />
          <circle cx="162" cy="110" r="9" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="3" />
          <circle cx="162" cy="110" r="3" fill={PALETTE.indigo} />
          {/* Verified badge */}
          <circle cx="182" cy="34" r="15" fill={PALETTE.emerald} />
          <path d="M175 34 L180 39 L190 29" fill="none" stroke={PALETTE.white} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'calendar':
      return (
        <g>
          {/* Calendar card */}
          <rect x="44" y="20" width="152" height="106" rx="8" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="2" />
          {/* Header band */}
          <path d="M44 28 C44 23 48 20 52 20 L188 20 C192 20 196 23 196 28 L196 44 L44 44 Z" fill={PALETTE.coral} />
          {/* Binding rings */}
          <rect x="74" y="12" width="8" height="18" rx="4" fill={PALETTE.ink} />
          <rect x="158" y="12" width="8" height="18" rx="4" fill={PALETTE.ink} />
          {/* Month grid */}
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3, 4].map((col) => {
              const x = 58 + col * 26;
              const y = 56 + row * 22;
              const isFocus = row === 1 && col === 2;
              const isDone = row === 0 && col <= 3;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={x}
                  y={y}
                  width="18"
                  height="14"
                  rx="3"
                  fill={isFocus ? PALETTE.indigo : isDone ? PALETTE.emerald : PALETTE.paper}
                  opacity={isDone ? 0.25 : 1}
                  stroke={isFocus ? PALETTE.indigo : PALETTE.border}
                  strokeWidth="1.2"
                />
              );
            }),
          )}
          {/* Milestone check */}
          <path d="M114 85 L118 89 L125 81" fill="none" stroke={PALETTE.white} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'restaurant':
      return (
        <g>
          {/* Overhead minimalist pendant */}
          <line x1="120" y1="6" x2="120" y2="24" stroke={PALETTE.muted} strokeWidth="2" />
          <path d="M98 24 L142 24 L132 36 L108 36 Z" fill={PALETTE.amber} />
          {/* Table surface & linen */}
          <rect x="20" y="98" width="200" height="8" rx="3" fill={PALETTE.ink} />
          <path d="M46 106 L194 106 L186 128 L54 128 Z" fill={PALETTE.white} stroke={PALETTE.border} strokeWidth="1.5" />
          {/* Cloche / dome plate */}
          <ellipse cx="116" cy="96" rx="44" ry="6" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="2" />
          <path d="M78 94 C78 62 154 62 154 94 Z" fill={PALETTE.paper} stroke={PALETTE.ink} strokeWidth="2.2" />
          <circle cx="116" cy="64" r="4.5" fill={PALETTE.coral} />
          {/* Stemware glass */}
          <path d="M174 58 L194 58 L191 76 C190 82 178 82 177 76 Z" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="2" />
          <path d="M176 68 L192 68 L191 75 C190 80 178 80 177 75 Z" fill={PALETTE.indigo} opacity="0.35" />
          <line x1="184" y1="81" x2="184" y2="96" stroke={PALETTE.ink} strokeWidth="2" />
          <line x1="176" y1="96" x2="192" y2="96" stroke={PALETTE.ink} strokeWidth="2" strokeLinecap="round" />
          {/* Minimalist menu card */}
          <rect x="38" y="68" width="24" height="30" rx="2" fill={PALETTE.indigo} />
          <line x1="43" y1="77" x2="57" y2="77" stroke={PALETTE.white} strokeWidth="2" />
          <line x1="43" y1="84" x2="54" y2="84" stroke={PALETTE.white} strokeWidth="1.5" opacity="0.7" />
        </g>
      );

    case 'city_skyline':
      return (
        <g>
          {/* Horizon sky band */}
          <rect x="14" y="16" width="212" height="106" rx="8" fill={PALETTE.white} stroke={PALETTE.border} strokeWidth="1.5" />
          <circle cx="192" cy="38" r="11" fill={PALETTE.amber} opacity="0.75" />
          {/* Architectural buildings */}
          <rect x="28" y="64" width="28" height="58" fill={PALETTE.border} stroke={PALETTE.ink} strokeWidth="1.5" />
          <rect x="60" y="42" width="34" height="80" fill={PALETTE.indigo} />
          <rect x="98" y="28" width="32" height="94" fill={PALETTE.ink} />
          <line x1="114" y1="18" x2="114" y2="28" stroke={PALETTE.coral} strokeWidth="2.5" />
          <rect x="134" y="52" width="32" height="70" fill={PALETTE.cobalt} />
          <rect x="170" y="72" width="38" height="50" fill={PALETTE.muted} />
          {/* Clean window grids */}
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <rect x="68" y={50 + r * 14} width="6" height="6" fill={PALETTE.paper} opacity="0.85" />
              <rect x="80" y={50 + r * 14} width="6" height="6" fill={PALETTE.paper} opacity="0.85" />
              <rect x="106" y={38 + r * 16} width="6" height="7" fill={PALETTE.amber} />
              <rect x="118" y={38 + r * 16} width="6" height="7" fill={PALETTE.paper} opacity="0.75" />
              <rect x="142" y={60 + r * 12} width="16" height="4" fill={PALETTE.white} opacity="0.65" />
            </g>
          ))}
          <line x1="14" y1="122" x2="226" y2="122" stroke={PALETTE.ink} strokeWidth="3" strokeLinecap="round" />
        </g>
      );

    case 'delivery_truck':
      return (
        <g>
          {/* Route road */}
          <line x1="16" y1="116" x2="224" y2="116" stroke={PALETTE.ink} strokeWidth="3" strokeLinecap="round" />
          {/* Speed lines */}
          <line x1="20" y1="62" x2="40" y2="62" stroke={PALETTE.amber} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="26" y1="74" x2="42" y2="74" stroke={PALETTE.border} strokeWidth="2.5" strokeLinecap="round" />
          {/* Cargo box */}
          <rect x="46" y="42" width="98" height="62" rx="4" fill={PALETTE.white} stroke={PALETTE.ink} strokeWidth="2.5" />
          <rect x="46" y="72" width="98" height="12" fill={PALETTE.indigo} />
          <rect x="56" y="52" width="32" height="12" rx="2" fill={PALETTE.emerald} opacity="0.2" stroke={PALETTE.emerald} strokeWidth="1.5" />
          {/* Cab */}
          <path d="M144 58 L174 58 L192 78 L192 104 L144 104 Z" fill={PALETTE.cobalt} stroke={PALETTE.ink} strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="152,65 170,65 182,78 152,78" fill={PALETTE.paper} />
          <rect x="188" y="88" width="6" height="8" rx="1" fill={PALETTE.amber} />
          {/* Wheels */}
          <circle cx="76" cy="108" r="11" fill={PALETTE.ink} />
          <circle cx="76" cy="108" r="4.5" fill={PALETTE.paper} />
          <circle cx="168" cy="108" r="11" fill={PALETTE.ink} />
          <circle cx="168" cy="108" r="4.5" fill={PALETTE.paper} />
          {/* Destination pin */}
          <path d="M210 34 C203 34 198 39 198 46 C198 55 210 66 210 66 C210 66 222 55 222 46 C222 39 217 34 210 34 Z" fill={PALETTE.coral} />
          <circle cx="210" cy="46" r="4" fill={PALETTE.white} />
        </g>
      );

    case 'interview':
      return (
        <g>
          {/* Office wall frame */}
          <rect x="68" y="16" width="104" height="44" rx="4" fill={PALETTE.white} stroke={PALETTE.border} strokeWidth="1.5" />
          <line x1="84" y1="32" x2="156" y2="32" stroke={PALETTE.indigo} strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
          <line x1="94" y1="44" x2="146" y2="44" stroke={PALETTE.border} strokeWidth="2.5" strokeLinecap="round" />
          {/* Floor line */}
          <line x1="18" y1="120" x2="222" y2="120" stroke={PALETTE.ink} strokeWidth="2.5" strokeLinecap="round" />
          {/* Left modern armchair & silhouette */}
          <circle cx="58" cy="54" r="10" fill={PALETTE.indigo} />
          <path d="M40 94 L40 72 C40 66 72 66 72 78 L72 94 Z" fill={PALETTE.indigo} opacity="0.85" />
          <rect x="34" y="88" width="44" height="10" rx="3" fill={PALETTE.ink} />
          <rect x="40" y="98" width="5" height="22" fill={PALETTE.muted} />
          <rect x="68" y="98" width="5" height="22" fill={PALETTE.muted} />
          {/* Right modern armchair & silhouette */}
          <circle cx="182" cy="54" r="10" fill={PALETTE.cobalt} />
          <path d="M168 94 L168 78 C168 66 200 66 200 72 L200 94 Z" fill={PALETTE.cobalt} opacity="0.85" />
          <rect x="162" y="88" width="44" height="10" rx="3" fill={PALETTE.ink} />
          <rect x="167" y="98" width="5" height="22" fill={PALETTE.muted} />
          <rect x="195" y="98" width="5" height="22" fill={PALETTE.muted} />
          {/* Center briefing table & portfolio */}
          <rect x="92" y="92" width="56" height="6" rx="2" fill={PALETTE.ink} />
          <rect x="117" y="98" width="6" height="22" fill={PALETTE.muted} />
          <rect x="104" y="85" width="32" height="7" rx="1.5" fill={PALETTE.amber} />
          {/* Calm dialogue waves */}
          <path d="M96 66 L144 66" stroke={PALETTE.emerald} strokeWidth="2.2" strokeDasharray="4 4" strokeLinecap="round" />
        </g>
      );
  }
}

export interface ConceptSceneProps {
  scene: SceneKey;
  title?: string;
  className?: string;
}

export function ConceptScene({ scene, title, className }: ConceptSceneProps) {
  const label = title ?? SCENE_LABELS[scene];
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 140"
      role="img"
      aria-label={label}
      className={className}
      style={{ display: 'block', width: '100%', height: 'auto', background: PALETTE.paper, borderRadius: '10px' }}
    >
      <title>{label}</title>
      <rect x="0" y="0" width="240" height="140" fill={PALETTE.paper} />
      {renderSceneArtwork(scene)}
    </svg>
  );
}
