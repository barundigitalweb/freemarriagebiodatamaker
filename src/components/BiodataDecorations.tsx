import React from 'react';

/**
 * Islamic Arch with 3 Hanging Lanterns (Fanous) & Geometric Lattice
 * Matches authentic Islamic Nikah biodata cards (Image 1 style)
 */
export function IslamicArchHeader() {
  return (
    <div className="w-full relative overflow-hidden pt-1 pb-3 text-center">
      <svg
        viewBox="0 0 500 95"
        className="w-full h-auto max-h-24 mx-auto text-amber-300 drop-shadow-sm"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Decorative Top Moroccan Geometric Lattice */}
        <path
          d="M0 0 H500 V30 C450 30 420 10 375 25 C330 40 300 20 250 45 C200 20 170 40 125 25 C80 10 50 30 0 30 Z"
          fill="currentColor"
          fillOpacity="0.08"
        />

        {/* Main Scalloped Islamic Arch */}
        <path
          d="M5 0 V42 Q40 45 75 35 T155 35 T220 50 Q250 78 280 50 T345 35 T425 35 Q460 45 495 42 V0"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M10 0 V38 Q40 40 75 30 T155 30 T220 44 Q250 70 280 44 T345 30 T425 30 Q460 40 490 38 V0"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="3 3"
          fill="none"
        />

        {/* Left Hanging Lantern */}
        <g transform="translate(60, 0)">
          <line x1="0" y1="0" x2="0" y2="40" stroke="currentColor" strokeWidth="1" />
          <path d="M-6 40 L6 40 L8 45 L5 58 L0 63 L-5 58 L-8 45 Z" fill="#fef08a" stroke="currentColor" strokeWidth="1" />
          <circle cx="0" cy="50" r="2.5" fill="#f59e0b" />
          <line x1="0" y1="63" x2="0" y2="68" stroke="currentColor" strokeWidth="1" />
        </g>

        {/* Center Main Lantern */}
        <g transform="translate(250, 0)">
          <line x1="0" y1="0" x2="0" y2="28" stroke="currentColor" strokeWidth="1.2" />
          {/* Crescent Moon & Star at apex */}
          <path
            d="M-7 14 A6 6 0 1 0 5 18 A4.5 4.5 0 0 1 -7 14 Z"
            fill="currentColor"
          />
          <path d="M-8 28 L8 28 L10 35 L6 50 L0 57 L-6 50 L-10 35 Z" fill="#fef08a" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="0" cy="42" r="3.5" fill="#f59e0b" />
          <line x1="0" y1="57" x2="0" y2="64" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="0" cy="65" r="1.5" fill="currentColor" />
        </g>

        {/* Right Hanging Lantern */}
        <g transform="translate(440, 0)">
          <line x1="0" y1="0" x2="0" y2="40" stroke="currentColor" strokeWidth="1" />
          <path d="M-6 40 L6 40 L8 45 L5 58 L0 63 L-5 58 L-8 45 Z" fill="#fef08a" stroke="currentColor" strokeWidth="1" />
          <circle cx="0" cy="50" r="2.5" fill="#f59e0b" />
          <line x1="0" y1="63" x2="0" y2="68" stroke="currentColor" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Islamic Floral Border for Bottom of Biodata (Image 1 style)
 */
export function IslamicFloralFooter() {
  return (
    <div className="w-full relative overflow-hidden -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 pt-3 mt-4">
      <svg
        viewBox="0 0 500 55"
        className="w-full h-auto max-h-16 text-emerald-800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft garden foliage base */}
        <path
          d="M0 45 C40 35 70 50 110 40 C150 30 190 48 230 38 C270 28 310 45 350 35 C390 25 430 46 470 38 L500 45 V55 H0 Z"
          fill="#064e3b"
          fillOpacity="0.4"
        />
        {/* Soft floral blossoms */}
        <g fill="#fbcfe8" stroke="#be185d" strokeWidth="0.5">
          <circle cx="45" cy="38" r="5" />
          <circle cx="105" cy="34" r="6" />
          <circle cx="170" cy="38" r="5.5" />
          <circle cx="230" cy="32" r="6.5" />
          <circle cx="295" cy="36" r="5" />
          <circle cx="360" cy="32" r="6.5" />
          <circle cx="425" cy="37" r="5.5" />
          <circle cx="475" cy="35" r="5" />
        </g>
        {/* Golden flower centers */}
        <g fill="#f59e0b">
          <circle cx="45" cy="38" r="2" />
          <circle cx="105" cy="34" r="2.5" />
          <circle cx="170" cy="38" r="2" />
          <circle cx="230" cy="32" r="2.5" />
          <circle cx="295" cy="36" r="2" />
          <circle cx="360" cy="32" r="2.5" />
          <circle cx="425" cy="37" r="2" />
          <circle cx="475" cy="35" r="2" />
        </g>
        {/* Delicate green vine line */}
        <path
          d="M0 48 Q125 35 250 48 T500 48"
          stroke="#10b981"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>
    </div>
  );
}

/**
 * Lord Ganesha Silhouette Watermark
 * Matches traditional Vedic / Hindu biodata format (Image 3 style)
 */
export function GaneshaWatermark() {
  return (
    <div
      className="absolute bottom-2 right-2 w-56 h-72 pointer-events-none select-none z-0 opacity-[0.14]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 240"
        className="w-full h-full text-amber-700"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Traditional Auspicious Ganesha Line Silhouette */}
        {/* Mukut / Crown */}
        <path d="M100 15 L108 35 L118 38 L100 20 L82 38 L92 35 Z" />
        <path d="M96 35 L104 35 L107 48 L93 48 Z" />
        <circle cx="100" cy="30" r="2" />

        {/* Tilak on Forehead */}
        <path d="M98 52 Q100 48 102 52 L103 62 Q100 64 97 62 Z" />
        <path d="M94 56 Q100 54 106 56" stroke="currentColor" strokeWidth="1" fill="none" />
        <circle cx="100" cy="60" r="1.5" />

        {/* Ears (Supadakara Karna) */}
        {/* Left Ear */}
        <path
          d="M85 58 C65 52 48 68 45 88 C42 108 55 120 72 122 C78 123 82 118 84 112"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Right Ear */}
        <path
          d="M115 58 C135 52 152 68 155 88 C158 108 145 120 128 122 C122 123 118 118 116 112"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Head Contour & Curved Trunk (Vakratunda) */}
        <path
          d="M88 65 Q100 62 112 65 Q115 80 110 98 Q106 115 108 135 Q110 152 118 165 Q126 178 138 180 Q148 181 150 172 Q151 163 142 160 Q132 158 130 166"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Single Tusk (Ekadanta) */}
        <path d="M92 98 L85 106 L91 106 Z" />

        {/* Modak in Hand / Trunk Tip */}
        <ellipse cx="140" cy="165" rx="5" ry="4" />

        {/* Belly Contour (Lambodara) */}
        <path
          d="M75 130 C60 148 62 178 78 200 C92 218 120 222 145 210 C165 200 175 180 172 155"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />

        {/* Blessing Hand (Abhaya Mudra) */}
        <path
          d="M62 145 Q50 155 58 168 Q68 178 75 170"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}

/**
 * Traditional Hindu Top Flourish with Shree Ganesh Calligraphy Ornament
 */
export function HinduCalligraphyHeader({ headerText }: { headerText: string }) {
  return (
    <div className="text-center pb-2 pt-1 border-b-2 border-amber-500/40 relative">
      {/* Auspicious Trishul / Kalash Motif */}
      <div className="flex items-center justify-center gap-2 mb-1 text-amber-700">
        <span className="text-sm">✦</span>
        <span className="text-base sm:text-lg font-black tracking-widest text-amber-900 font-serif">
          {headerText || '॥ श्री गणेशाय नमः ॥'}
        </span>
        <span className="text-sm">✦</span>
      </div>
      <div className="flex items-center justify-center gap-1.5 opacity-60">
        <span className="h-[1px] w-12 bg-amber-600"></span>
        <span className="text-[10px] text-amber-800">ॐ</span>
        <span className="h-[1px] w-12 bg-amber-600"></span>
      </div>
    </div>
  );
}

/**
 * Royal Mandala Filigree Ring for Portrait Photo (Image 2 style)
 */
export function RoyalMandalaRing({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative inline-flex items-center justify-center p-2 rounded-full mx-auto">
      {/* Shimmering Golden Mandala Border */}
      <div className="absolute inset-0 rounded-full border-2 border-amber-400/80 shadow-[0_0_15px_rgba(245,158,11,0.3)] pointer-events-none"></div>
      <div className="absolute -inset-1 rounded-full border border-dashed border-amber-300/60 animate-spin-slow pointer-events-none"></div>

      {/* Circular Masked Content */}
      <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-amber-200 shadow-xl bg-amber-950/40 shrink-0 relative z-10">
        {children}
      </div>
    </div>
  );
}

/**
 * Elegant Golden Corner Flourishes
 */
export function CornerFiligree() {
  return (
    <>
      {/* Top Left */}
      <div className="absolute top-2 left-2 w-8 h-8 pointer-events-none opacity-40 text-amber-500">
        <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 38 V12 Q2 2 12 2 H38" />
          <circle cx="10" cy="10" r="3" fill="currentColor" />
        </svg>
      </div>
      {/* Top Right */}
      <div className="absolute top-2 right-2 w-8 h-8 pointer-events-none opacity-40 text-amber-500">
        <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M38 38 V12 Q38 2 28 2 H2" />
          <circle cx="30" cy="10" r="3" fill="currentColor" />
        </svg>
      </div>
      {/* Bottom Left */}
      <div className="absolute bottom-2 left-2 w-8 h-8 pointer-events-none opacity-40 text-amber-500">
        <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 2 V28 Q2 38 12 38 H38" />
          <circle cx="10" cy="30" r="3" fill="currentColor" />
        </svg>
      </div>
      {/* Bottom Right */}
      <div className="absolute bottom-2 right-2 w-8 h-8 pointer-events-none opacity-40 text-amber-500">
        <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M38 2 V28 Q38 38 28 38 H2" />
          <circle cx="30" cy="30" r="3" fill="currentColor" />
        </svg>
      </div>
    </>
  );
}

/**
 * Temple Deepam Watermark for South Indian / Temple Gold template
 */
export function TempleDeepamWatermark() {
  return (
    <div
      className="absolute bottom-2 right-2 w-48 h-64 pointer-events-none select-none z-0 opacity-[0.10]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 240"
        className="w-full h-full text-amber-700"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Sacred Deepam / Lamp & Kalash */}
        <path d="M100 20 C103 35 112 50 100 65 C88 50 97 35 100 20 Z" fill="#ea580c" />
        <ellipse cx="100" cy="70" rx="30" ry="12" fill="#ca8a04" />
        <path d="M70 70 Q100 100 130 70 Q120 120 100 130 Q80 120 70 70 Z" fill="#b45309" />
        <path d="M90 130 H110 V180 H90 Z" fill="#92400e" />
        <ellipse cx="100" cy="185" rx="45" ry="15" fill="#ca8a04" />
        <ellipse cx="100" cy="195" rx="55" ry="12" fill="#b45309" />
      </svg>
    </div>
  );
}

/**
 * Islamic Star & Crescent Arch for Sapphire Noor template
 */
export function IslamicSapphireArch() {
  return (
    <div className="w-full relative overflow-hidden pt-1 pb-2 text-center">
      <svg
        viewBox="0 0 500 80"
        className="w-full h-auto max-h-20 mx-auto text-amber-300 drop-shadow-sm"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M10 0 V35 Q125 55 250 20 Q375 55 490 35 V0"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M15 0 V30 Q125 50 250 15 Q375 50 485 30 V0"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeDasharray="3 3"
          fill="none"
        />
        {/* Center Crescent Moon & Star */}
        <g transform="translate(250, 42)">
          <path
            d="M-10 -8 A10 10 0 1 0 8 2 A7.5 7.5 0 0 1 -10 -8 Z"
            fill="currentColor"
          />
          <polygon points="6,-6 8,-2 12,-2 9,1 10,5 6,3 2,5 3,1 0,-2 4,-2" fill="#fef08a" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Hand-crafted Marigold Flower Blossom helper SVG primitive for toran garlands
 */
function MarigoldBlossom({ cx, cy, r = 6 }: { cx: number; cy: number; r?: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="0" cy="0" r={r} fill="#ea580c" />
      <circle cx="0" cy="0" r={r * 0.78} fill="#f59e0b" />
      <circle cx="0" cy="0" r={r * 0.52} fill="#fbbf24" />
      <circle cx="0" cy="0" r={r * 0.24} fill="#fef08a" />
    </g>
  );
}

/**
 * Hanging Marigold Toran Header for Peacock Mandap template (Original SVG art)
 */
export function MarigoldToranHeader() {
  return (
    <div className="w-full relative overflow-hidden pt-0 pb-1 text-center pointer-events-none select-none" aria-hidden="true">
      <svg
        viewBox="0 0 500 54"
        className="w-full h-auto max-h-14 mx-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Scalloped Leaf Garland Vines */}
        <path
          d="M0 4 Q83 28 166 4 Q250 32 334 4 Q417 28 500 4"
          stroke="#10b981"
          strokeWidth="2.2"
          fill="none"
        />
        <path
          d="M0 2 Q250 18 500 2"
          stroke="#f59e0b"
          strokeWidth="1"
          strokeDasharray="3 3"
          fill="none"
          opacity="0.7"
        />

        {/* Side Hanging Floral Strings */}
        <line x1="28" y1="12" x2="28" y2="48" stroke="#10b981" strokeWidth="1.5" />
        <MarigoldBlossom cx={28} cy={22} r={5} />
        <MarigoldBlossom cx={28} cy={35} r={5} />
        <polygon points="28,43 24,51 32,51" fill="#fbbf24" />

        <line x1="472" y1="12" x2="472" y2="48" stroke="#10b981" strokeWidth="1.5" />
        <MarigoldBlossom cx={472} cy={22} r={5} />
        <MarigoldBlossom cx={472} cy={35} r={5} />
        <polygon points="472,43 468,51 476,51" fill="#fbbf24" />

        {/* Garland Blossoms along Catenary Curves */}
        <MarigoldBlossom cx={50} cy={14} r={5.5} />
        <MarigoldBlossom cx={83} cy={17} r={6.5} />
        <MarigoldBlossom cx={118} cy={14} r={5.5} />
        <MarigoldBlossom cx={166} cy={6} r={5} />
        <MarigoldBlossom cx={206} cy={16} r={6} />
        <MarigoldBlossom cx={250} cy={19} r={7} />
        <MarigoldBlossom cx={294} cy={16} r={6} />
        <MarigoldBlossom cx={334} cy={6} r={5} />
        <MarigoldBlossom cx={382} cy={14} r={5.5} />
        <MarigoldBlossom cx={417} cy={17} r={6.5} />
        <MarigoldBlossom cx={450} cy={14} r={5.5} />
      </svg>
    </div>
  );
}

/**
 * Centered Subtle Lotus Mandala Watermark for Peacock Mandap Heritage
 */
export function TealMandalaWatermark() {
  const petals = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <div
      className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 opacity-[0.09]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 240 240" className="w-72 h-72 text-amber-300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="120" cy="120" r="95" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="120" cy="120" r="72" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="120" cy="120" r="40" stroke="currentColor" strokeWidth="1.2" />
        {petals.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 120 120)`}>
            <path d="M120 26 Q134 55 120 82 Q106 55 120 26 Z" stroke="currentColor" strokeWidth="1.2" fill="currentColor" fillOpacity="0.16" />
            <circle cx="120" cy="18" r="2.5" fill="currentColor" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Soft Watercolor-Style Botanical Rose Corner Sprays for Blush Mint Botanical (Original SVG)
 */
export function BotanicalCornerSprays() {
  return (
    <>
      {/* Top-Right Watercolor Rose Bouquet */}
      <div className="absolute -top-2 -right-2 w-36 h-36 pointer-events-none select-none z-0 opacity-90" aria-hidden="true">
        <svg viewBox="0 0 160 160" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Soft Botanical Mint Leaves */}
          <ellipse cx="90" cy="36" rx="22" ry="9" transform="rotate(-28 90 36)" fill="#10b981" fillOpacity="0.24" />
          <ellipse cx="126" cy="72" rx="20" ry="9" transform="rotate(35 126 72)" fill="#059669" fillOpacity="0.22" />
          <ellipse cx="70" cy="20" rx="16" ry="7" transform="rotate(-12 70 20)" fill="#34d399" fillOpacity="0.28" />
          <ellipse cx="138" cy="100" rx="14" ry="6" transform="rotate(62 138 100)" fill="#10b981" fillOpacity="0.2" />
          {/* Layered Watercolor Rose Blossom */}
          <circle cx="114" cy="40" r="22" fill="#f43f5e" fillOpacity="0.2" />
          <circle cx="110" cy="43" r="15" fill="#fb7185" fillOpacity="0.34" />
          <circle cx="116" cy="38" r="9" fill="#e11d48" fillOpacity="0.4" />
          <circle cx="114" cy="40" r="3" fill="#fbbf24" fillOpacity="0.85" />
          {/* Secondary Bud */}
          <circle cx="136" cy="56" r="11" fill="#f43f5e" fillOpacity="0.22" />
          <circle cx="134" cy="57" r="6" fill="#be123c" fillOpacity="0.35" />
          <circle cx="88" cy="22" r="9" fill="#fda4af" fillOpacity="0.4" />
        </svg>
      </div>

      {/* Bottom-Left Symmetrical Rose Bouquet */}
      <div className="absolute -bottom-2 -left-2 w-36 h-36 pointer-events-none select-none z-0 opacity-90" aria-hidden="true">
        <svg viewBox="0 0 160 160" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="70" cy="124" rx="22" ry="9" transform="rotate(-28 70 124)" fill="#10b981" fillOpacity="0.24" />
          <ellipse cx="34" cy="88" rx="20" ry="9" transform="rotate(35 34 88)" fill="#059669" fillOpacity="0.22" />
          <ellipse cx="90" cy="140" rx="16" ry="7" transform="rotate(-12 90 140)" fill="#34d399" fillOpacity="0.28" />
          <circle cx="46" cy="120" r="22" fill="#f43f5e" fillOpacity="0.2" />
          <circle cx="50" cy="117" r="15" fill="#fb7185" fillOpacity="0.34" />
          <circle cx="44" cy="122" r="9" fill="#e11d48" fillOpacity="0.4" />
          <circle cx="46" cy="120" r="3" fill="#fbbf24" fillOpacity="0.85" />
          <circle cx="24" cy="104" r="11" fill="#f43f5e" fillOpacity="0.22" />
          <circle cx="26" cy="103" r="6" fill="#be123c" fillOpacity="0.35" />
        </svg>
      </div>
    </>
  );
}

/**
 * Midnight Indigo & Antique Gold Floral Footer Flourish (Original SVG)
 */
export function IndigoGoldCrestFooter() {
  return (
    <div className="w-full relative overflow-hidden pt-2 text-center pointer-events-none select-none" aria-hidden="true">
      <svg
        viewBox="0 0 500 32"
        className="w-full h-auto max-h-8 mx-auto text-amber-300 opacity-75"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M20 18 Q135 6 250 18 Q365 6 480 18" stroke="currentColor" strokeWidth="1.2" />
        <path d="M50 22 Q150 14 250 22 Q350 14 450 22" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 3" />
        {/* Center Diamond & Lotus Dots */}
        <polygon points="250,7 256,16 250,25 244,16" fill="#fbbf24" />
        <circle cx="228" cy="16" r="2.2" fill="currentColor" />
        <circle cx="272" cy="16" r="2.2" fill="currentColor" />
        <circle cx="140" cy="13" r="2" fill="currentColor" />
        <circle cx="360" cy="13" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}

/**
 * Midnight Navy Top Sacred Emblem Crest (Original SVG)
 */
export function MidnightOmCrest({ headerText }: { headerText: string }) {
  return (
    <div className="text-center pb-1.5 relative z-10">
      <div className="inline-flex items-center justify-center gap-2.5 mb-1">
        <span className="h-[1px] w-10 sm:w-14 bg-amber-400/50"></span>
        <div className="w-9 h-9 rounded-full border border-amber-400/70 bg-indigo-950/80 flex items-center justify-center text-amber-300 text-lg font-serif shadow-sm">
          ॐ
        </div>
        <span className="h-[1px] w-10 sm:w-14 bg-amber-400/50"></span>
      </div>
      <div className="text-xs sm:text-sm font-extrabold tracking-widest uppercase text-amber-300">
        {headerText}
      </div>
    </div>
  );
}

/**
 * Flush Antique Gold Scalloped Lattice Valance Header (Original SVG)
 */
export function GoldenJaaliValance() {
  const arches = [0, 75, 150, 225, 300, 375, 450, 525];
  return (
    <div className="w-auto -mx-4 -mt-4 sm:-mx-8 sm:-mt-8 mb-2 overflow-hidden pointer-events-none select-none relative z-10" aria-hidden="true">
      <svg viewBox="0 0 600 56" className="w-full h-auto max-h-14 text-amber-700" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="600" height="6" fill="#d97706" fillOpacity="0.85" />
        <line x1="0" y1="9" x2="600" y2="9" stroke="#b45309" strokeWidth="1" strokeOpacity="0.65" />
        {arches.map((x) => (
          <g key={x} transform={`translate(${x}, 0)`}>
            {/* Scalloped outer curve */}
            <path d="M0 9 Q37.5 42 75 9" stroke="#b45309" strokeWidth="1.4" fill="#f59e0b" fillOpacity="0.12" />
            <path d="M8 9 Q37.5 34 67 9" stroke="#d97706" strokeWidth="0.9" strokeDasharray="2 2" fill="none" />
            {/* Center Arch Petal & Drop */}
            <path d="M37.5 14 Q43 22 37.5 30 Q32 22 37.5 14 Z" fill="#d97706" fillOpacity="0.55" />
            <polygon points="37.5,35 41,42 37.5,48 34,42" fill="#b45309" fillOpacity="0.7" />
            <circle cx="0" cy="20" r="2" fill="#d97706" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Flush Slender Antique Gold Lace Footer Trim (Original SVG)
 */
export function GoldenJaaliFooter() {
  const arches = [0, 75, 150, 225, 300, 375, 450, 525];
  return (
    <div className="w-auto -mx-4 -mb-4 sm:-mx-8 sm:-mb-8 mt-3 overflow-hidden pointer-events-none select-none relative z-10" aria-hidden="true">
      <svg viewBox="0 0 600 20" className="w-full h-auto max-h-6 text-amber-700" fill="none" xmlns="http://www.w3.org/2000/svg">
        {arches.map((x) => (
          <path key={x} d={`M${x} 16 Q${x + 37.5} 4 ${x + 75} 16`} stroke="#b45309" strokeWidth="1.1" fill="#f59e0b" fillOpacity="0.1" />
        ))}
        <rect x="0" y="16" width="600" height="4" fill="#d97706" fillOpacity="0.8" />
      </svg>
    </div>
  );
}

/**
 * Sky Matte Baroque Scrollwork Corners (Original SVG)
 */
export function AzureBaroqueCorners() {
  return (
    <>
      <div className="absolute top-1.5 left-1.5 w-10 h-10 pointer-events-none select-none text-slate-800/80 z-10" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M4 44 C4 22 10 10 24 6 C30 4 36 8 34 13 C32 17 26 16 25 12" />
          <path d="M6 26 C12 24 18 18 22 8" strokeWidth="1" />
          <circle cx="13" cy="13" r="2.2" fill="currentColor" />
          <circle cx="40" cy="6" r="1.5" fill="currentColor" />
          <circle cx="6" cy="40" r="1.5" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute top-1.5 right-1.5 w-10 h-10 pointer-events-none select-none text-slate-800/80 scale-x-[-1] z-10" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M4 44 C4 22 10 10 24 6 C30 4 36 8 34 13 C32 17 26 16 25 12" />
          <path d="M6 26 C12 24 18 18 22 8" strokeWidth="1" />
          <circle cx="13" cy="13" r="2.2" fill="currentColor" />
          <circle cx="40" cy="6" r="1.5" fill="currentColor" />
          <circle cx="6" cy="40" r="1.5" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-1.5 left-1.5 w-10 h-10 pointer-events-none select-none text-slate-800/80 scale-y-[-1] z-10" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M4 44 C4 22 10 10 24 6 C30 4 36 8 34 13 C32 17 26 16 25 12" />
          <path d="M6 26 C12 24 18 18 22 8" strokeWidth="1" />
          <circle cx="13" cy="13" r="2.2" fill="currentColor" />
          <circle cx="40" cy="6" r="1.5" fill="currentColor" />
          <circle cx="6" cy="40" r="1.5" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-1.5 right-1.5 w-10 h-10 pointer-events-none select-none text-slate-800/80 scale-[-1] z-10" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M4 44 C4 22 10 10 24 6 C30 4 36 8 34 13 C32 17 26 16 25 12" />
          <path d="M6 26 C12 24 18 18 22 8" strokeWidth="1" />
          <circle cx="13" cy="13" r="2.2" fill="currentColor" />
          <circle cx="40" cy="6" r="1.5" fill="currentColor" />
          <circle cx="6" cy="40" r="1.5" fill="currentColor" />
        </svg>
      </div>
    </>
  );
}

/**
 * Sapphire-Indigo Ink Botanical Sprays in Top-Left & Bottom-Right (Original SVG)
 */
export function IndigoWaterbloomSprays() {
  const petals = [0, 72, 144, 216, 288];
  return (
    <>
      <div className="absolute -top-2 -left-2 w-36 h-36 pointer-events-none select-none z-0 opacity-90" aria-hidden="true">
        <svg viewBox="0 0 160 160" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Botanical Indigo Foliage */}
          <ellipse cx="78" cy="24" rx="22" ry="8" transform="rotate(14 78 24)" fill="#6366f1" fillOpacity="0.2" />
          <ellipse cx="26" cy="84" rx="20" ry="8" transform="rotate(68 26 84)" fill="#3b82f6" fillOpacity="0.2" />
          <ellipse cx="58" cy="60" rx="18" ry="7" transform="rotate(40 58 60)" fill="#1e40af" fillOpacity="0.16" />
          {/* Primary 5-Petal Cobalt Blossom */}
          <g transform="translate(38, 38)">
            {petals.map((deg) => (
              <ellipse key={deg} cx="0" cy="-12" rx="9" ry="13" transform={`rotate(${deg})`} fill="#3b82f6" fillOpacity="0.32" />
            ))}
            {petals.map((deg) => (
              <ellipse key={`in-${deg}`} cx="0" cy="-8" rx="5.5" ry="8.5" transform={`rotate(${deg + 36})`} fill="#1d4ed8" fillOpacity="0.36" />
            ))}
            <circle cx="0" cy="0" r="4" fill="#fbbf24" fillOpacity="0.9" />
          </g>
          {/* Secondary Blossom Bud */}
          <g transform="translate(76, 44)">
            {petals.map((deg) => (
              <ellipse key={deg} cx="0" cy="-7" rx="5" ry="7" transform={`rotate(${deg})`} fill="#60a5fa" fillOpacity="0.34" />
            ))}
            <circle cx="0" cy="0" r="2.5" fill="#1e3a8a" fillOpacity="0.7" />
          </g>
          <circle cx="22" cy="108" r="7" fill="#93c5fd" fillOpacity="0.45" />
          <circle cx="102" cy="18" r="6" fill="#818cf8" fillOpacity="0.35" />
        </svg>
      </div>

      <div className="absolute -bottom-2 -right-2 w-36 h-36 pointer-events-none select-none z-0 opacity-90 rotate-180" aria-hidden="true">
        <svg viewBox="0 0 160 160" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="78" cy="24" rx="22" ry="8" transform="rotate(14 78 24)" fill="#6366f1" fillOpacity="0.2" />
          <ellipse cx="26" cy="84" rx="20" ry="8" transform="rotate(68 26 84)" fill="#3b82f6" fillOpacity="0.2" />
          <g transform="translate(38, 38)">
            {petals.map((deg) => (
              <ellipse key={deg} cx="0" cy="-12" rx="9" ry="13" transform={`rotate(${deg})`} fill="#3b82f6" fillOpacity="0.32" />
            ))}
            {petals.map((deg) => (
              <ellipse key={`in-${deg}`} cx="0" cy="-8" rx="5.5" ry="8.5" transform={`rotate(${deg + 36})`} fill="#1d4ed8" fillOpacity="0.36" />
            ))}
            <circle cx="0" cy="0" r="4" fill="#fbbf24" fillOpacity="0.9" />
          </g>
          <g transform="translate(76, 44)">
            {petals.map((deg) => (
              <ellipse key={deg} cx="0" cy="-7" rx="5" ry="7" transform={`rotate(${deg})`} fill="#60a5fa" fillOpacity="0.34" />
            ))}
            <circle cx="0" cy="0" r="2.5" fill="#1e3a8a" fillOpacity="0.7" />
          </g>
        </svg>
      </div>
    </>
  );
}

/**
 * Flush Nordic Slate-Blue Editorial Header Banner & Bottom Ribbon (Original SVG)
 */
export function SlateRibbonHeader({ headerText, fontFamily }: { headerText?: string; fontFamily?: string }) {
  return (
    <div className="w-auto -mx-4 -mt-4 sm:-mx-8 sm:-mt-8 mb-3 bg-[#475569] text-white px-6 py-3 text-center relative z-10 border-b-2 border-slate-300/60">
      <div className="flex items-center justify-center gap-2.5">
        <span className="h-[1px] w-10 bg-slate-300/50"></span>
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-slate-100" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <polygon points="12,2 15,9 22,12 15,15 12,22 9,15 2,12 9,9" fill="currentColor" fillOpacity="0.25" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
        <span className="h-[1px] w-10 bg-slate-300/50"></span>
      </div>
      {headerText && (
        <div
          className="text-xs sm:text-sm font-bold tracking-widest uppercase text-slate-100 mt-1"
          style={{ fontFamily }}
        >
          {headerText}
        </div>
      )}
    </div>
  );
}

export function SlateRibbonFooter() {
  return (
    <div className="w-auto -mx-4 -mb-4 sm:-mx-8 sm:-mb-8 mt-3 bg-[#475569] h-5 flex items-center justify-center relative z-10" aria-hidden="true">
      <div className="flex items-center gap-2 opacity-70">
        <span className="h-[1px] w-12 bg-slate-200"></span>
        <span className="w-1.5 h-1.5 rotate-45 bg-slate-100"></span>
        <span className="h-[1px] w-12 bg-slate-200"></span>
      </div>
    </div>
  );
}

/**
 * Stepped Antique Bronze Geometric Meander Corner Fretwork (Original SVG)
 */
export function BronzeMeanderCorners() {
  const cornerPath = (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square">
      <path d="M4 40 V4 H40" />
      <path d="M10 34 V10 H34" strokeWidth="1.2" />
      <path d="M10 22 H18 V16 H14" strokeWidth="1.2" />
      <path d="M22 10 V18 H16" strokeWidth="1.2" />
    </svg>
  );
  return (
    <>
      <div className="absolute top-1.5 left-1.5 w-9 h-9 pointer-events-none select-none text-[#8b5e3c]/80 z-10" aria-hidden="true">{cornerPath}</div>
      <div className="absolute top-1.5 right-1.5 w-9 h-9 pointer-events-none select-none text-[#8b5e3c]/80 scale-x-[-1] z-10" aria-hidden="true">{cornerPath}</div>
      <div className="absolute bottom-1.5 left-1.5 w-9 h-9 pointer-events-none select-none text-[#8b5e3c]/80 scale-y-[-1] z-10" aria-hidden="true">{cornerPath}</div>
      <div className="absolute bottom-1.5 right-1.5 w-9 h-9 pointer-events-none select-none text-[#8b5e3c]/80 scale-[-1] z-10" aria-hidden="true">{cornerPath}</div>
    </>
  );
}

/**
 * Subtle Upper-Right Lotus Mandala Watermark for Terracotta Pill Heritage (Original SVG)
 */
export function TerracottaLotusCornerWatermark() {
  const petals = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <div className="absolute -top-10 -right-10 w-64 h-64 pointer-events-none select-none z-0 opacity-[0.14] text-teal-600" aria-hidden="true">
      <svg viewBox="0 0 220 220" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="110" cy="110" r="88" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="110" cy="110" r="64" stroke="currentColor" strokeWidth="1.4" />
        {petals.map((deg) => (
          <path
            key={deg}
            d="M110 24 Q122 52 110 78 Q98 52 110 24 Z"
            transform={`rotate(${deg} 110 110)`}
            stroke="currentColor"
            strokeWidth="1.1"
            fill="currentColor"
            fillOpacity="0.18"
          />
        ))}
      </svg>
    </div>
  );
}
