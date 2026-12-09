import React from 'react';

interface ProjectArtworkProps {
  slug: string;
  className?: string;
}

/**
 * Distinct CSS + SVG compositions per project.
 * Blushbook renders the real storefront screenshot inside a zero-crop editorial showcase frame.
 * Concept projects each have their own palette and composition.
 */
export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({ slug, className = '' }) => {
  switch (slug) {
    case 'blushbook':
      // Real Case Study — Zero-crop browser showcase of the Blushbook storefront
      return (
        <div
          className={`relative w-full h-full overflow-hidden flex items-center justify-center p-4 sm:p-6 ${className}`}
          style={{
            background: 'linear-gradient(145deg, #24171B 0%, #3A2229 60%, #1B1215 100%)',
          }}
        >
          <div className="w-full max-w-[96%] rounded-xl overflow-hidden border border-white/15 shadow-2xl bg-[#141011]">
            <div className="flex items-center gap-1.5 px-3 py-2 bg-[#1D1517] border-b border-white/10">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-[#C8E01C]" />
              <span className="ml-2 font-mono-label text-[9px] text-white/50">
                getblushbook.com
              </span>
            </div>
            <img
              src="/work/blushbook/hero.jpg"
              alt="Blushbook — Custom photo books storefront (getblushbook.com)"
              loading="lazy"
              className="w-full h-auto block object-contain"
            />
          </div>
        </div>
      );

    case 'solis-climate':
      // Concept: Telemetry Dashboard UI — Deep Teal + Amber/Mint
      return (
        <div
          className={`relative w-full h-full overflow-hidden ${className}`}
          style={{
            background: 'linear-gradient(135deg, #071917 0%, #0E2F2A 55%, #144940 100%)',
          }}
        >
          <svg
            viewBox="0 0 800 450"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <pattern id="solis-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2DD4BF" strokeOpacity="0.1" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="800" height="450" fill="url(#solis-grid)" />

            <rect x="90" y="54" width="620" height="336" rx="18" fill="#0A1F1C" stroke="#2DD4BF" strokeOpacity="0.3" strokeWidth="1.5" />
            <rect x="120" y="84" width="165" height="68" rx="12" fill="#112E29" />
            <text x="138" y="110" fill="#2DD4BF" fontFamily="monospace" fontSize="11">LOAD_MW</text>
            <text x="138" y="138" fill="#F4F3EE" fontFamily="sans-serif" fontSize="22" fontWeight="700">412.8</text>

            <rect x="305" y="84" width="165" height="68" rx="12" fill="#112E29" />
            <text x="323" y="110" fill="#F59E0B" fontFamily="monospace" fontSize="11">RESERVE</text>
            <text x="323" y="138" fill="#F4F3EE" fontFamily="sans-serif" fontSize="22" fontWeight="700">94.2%</text>

            <rect x="490" y="84" width="190" height="68" rx="12" fill="#112E29" />
            <text x="508" y="110" fill="#94A3B8" fontFamily="monospace" fontSize="11">STATUS</text>
            <text x="508" y="138" fill="#2DD4BF" fontFamily="sans-serif" fontSize="20" fontWeight="700">NOMINAL</text>

            <path
              d="M 120 290 C 200 290, 220 210, 300 225 C 380 240, 420 175, 500 195 C 570 212, 620 160, 680 170"
              fill="none"
              stroke="#2DD4BF"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M 120 315 C 210 300, 260 270, 340 275 C 430 280, 480 235, 560 250 C 615 260, 650 225, 680 230"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );

    case 'mono-press':
      // Concept: Typographic Poster — Warm Bone + Espresso + Terracotta
      return (
        <div
          className={`relative w-full h-full overflow-hidden ${className}`}
          style={{
            background: 'linear-gradient(145deg, #EAE3D5 0%, #D9CFC0 100%)',
          }}
        >
          <svg
            viewBox="0 0 800 450"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <line x1="260" y1="0" x2="260" y2="450" stroke="#1C1917" strokeOpacity="0.14" strokeWidth="1" />
            <line x1="540" y1="0" x2="540" y2="450" stroke="#1C1917" strokeOpacity="0.14" strokeWidth="1" />
            <line x1="0" y1="150" x2="800" y2="150" stroke="#1C1917" strokeOpacity="0.14" strokeWidth="1" />
            <line x1="0" y1="300" x2="800" y2="300" stroke="#1C1917" strokeOpacity="0.14" strokeWidth="1" />

            <circle cx="585" cy="175" r="118" fill="#D95D39" />
            <text
              x="76"
              y="265"
              fill="#1C1917"
              fontFamily="sans-serif"
              fontSize="165"
              fontWeight="800"
              letterSpacing="-8"
            >
              MONO
            </text>
            <circle cx="76" cy="76" r="12" fill="none" stroke="#1C1917" strokeWidth="1.5" />
            <line x1="58" y1="76" x2="94" y2="76" stroke="#1C1917" strokeWidth="1.5" />
            <line x1="76" y1="58" x2="76" y2="94" stroke="#1C1917" strokeWidth="1.5" />
            <text x="104" y="81" fill="#1C1917" fontFamily="monospace" fontSize="13" fontWeight="600">
              ISSUE 03 // ARCHIVE MONOGRAPH
            </text>
          </svg>
        </div>
      );

    case 'veloce-os':
    default:
      // Concept: Phone UI + Node Canvas — Deep Indigo + Sky Blue + Violet
      return (
        <div
          className={`relative w-full h-full overflow-hidden ${className}`}
          style={{
            background: 'linear-gradient(145deg, #0D0C1D 0%, #1B1842 55%, #2B246D 100%)',
          }}
        >
          <svg
            viewBox="0 0 800 450"
            className="w-full h-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path
              d="M 160 155 C 250 155, 250 245, 340 245"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.5"
            />
            <path
              d="M 460 245 C 520 245, 530 175, 580 175"
              fill="none"
              stroke="#818CF8"
              strokeWidth="2.5"
            />

            <rect x="85" y="118" width="135" height="64" rx="14" fill="#151330" stroke="#38BDF8" strokeWidth="1.5" />
            <text x="103" y="145" fill="#38BDF8" fontFamily="monospace" fontSize="11">TRIGGER</text>
            <text x="103" y="167" fill="#F4F3EE" fontFamily="sans-serif" fontSize="15" fontWeight="600">onEvent()</text>

            <rect x="330" y="54" width="164" height="334" rx="26" fill="#0B0A18" stroke="#818CF8" strokeOpacity="0.6" strokeWidth="2" />
            <rect x="388" y="68" width="48" height="6" rx="3" fill="#F4F3EE" fillOpacity="0.25" />
            <rect x="348" y="96" width="128" height="72" rx="14" fill="#1E1B4B" />
            <text x="362" y="124" fill="#38BDF8" fontFamily="monospace" fontSize="10">LATENCY</text>
            <text x="362" y="150" fill="#F4F3EE" fontFamily="sans-serif" fontSize="22" fontWeight="700">12ms</text>
            <rect x="348" y="182" width="128" height="44" rx="12" fill="#38BDF8" />
            <text x="374" y="209" fill="#0B0B0A" fontFamily="sans-serif" fontSize="13" fontWeight="700">DEPLOY RUN</text>

            <rect x="570" y="140" width="145" height="68" rx="14" fill="#151330" stroke="#818CF8" strokeWidth="1.5" />
            <text x="588" y="167" fill="#818CF8" fontFamily="monospace" fontSize="11">EDGE_NODE</text>
            <text x="588" y="190" fill="#F4F3EE" fontFamily="sans-serif" fontSize="15" fontWeight="600">Synced ✓</text>
          </svg>
        </div>
      );
  }
};
