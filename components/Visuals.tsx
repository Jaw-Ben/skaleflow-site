/* Illustrations purement décoratives : aucun texte, ignorées par les lecteurs d'écran. */

export function WebVisual({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 440" className={`overflow-visible ${className}`} aria-hidden="true">
      <path d="M-240 810L-20 350C90 120 210 60 330 130s190 60 310-90l240-300" fill="none" stroke="#fbbf24" strokeWidth="56" strokeLinecap="round" opacity=".5" />
      <path d="M-170 580L-20 400C130 220 250 190 360 240s170 40 280-70l300-300" fill="none" stroke="#f59e0b" strokeWidth="22" strokeLinecap="round" opacity=".3" />
      <rect x="48" y="70" width="450" height="300" rx="18" fill="#fff" stroke="#c9cee0" />
      <circle cx="74" cy="94" r="5" fill="#fbbf24" />
      <circle cx="91" cy="94" r="5" fill="#c9cee0" />
      <circle cx="108" cy="94" r="5" fill="#c9cee0" />
      <path d="M48 116h450" stroke="#dfe3ef" />
      <rect x="76" y="148" width="150" height="16" rx="8" fill="#141926" />
      <rect x="76" y="174" width="112" height="16" rx="8" fill="#f59e0b" />
      <rect x="76" y="208" width="142" height="7" rx="3.5" fill="#c9cee0" />
      <rect x="76" y="222" width="120" height="7" rx="3.5" fill="#c9cee0" />
      <rect x="76" y="246" width="78" height="26" rx="7" fill="#141926" />
      <rect x="254" y="140" width="216" height="132" rx="12" fill="#dfe3ef" />
      <circle cx="428" cy="174" r="15" fill="#fff" />
      <path d="M254 248l62-58 48 44 30-26 76 64H266a12 12 0 0 1-12-12z" fill="#f59e0b" opacity=".75" />
      <rect x="76" y="294" width="122" height="52" rx="9" fill="#eceef5" />
      <rect x="212" y="294" width="122" height="52" rx="9" fill="#eceef5" />
      <rect x="348" y="294" width="122" height="52" rx="9" fill="#eceef5" />
      <rect x="438" y="176" width="116" height="226" rx="20" fill="#141926" />
      <rect x="445" y="183" width="102" height="212" rx="14" fill="#fff" />
      <rect x="478" y="190" width="36" height="7" rx="3.5" fill="#141926" />
      <rect x="456" y="212" width="66" height="10" rx="5" fill="#141926" />
      <rect x="456" y="228" width="48" height="10" rx="5" fill="#f59e0b" />
      <rect x="456" y="250" width="80" height="78" rx="9" fill="#dfe3ef" />
      <path d="M456 312l24-26 20 20 14-12 22 34h-71a9 9 0 0 1-9-9z" fill="#f59e0b" opacity=".75" />
      <rect x="456" y="340" width="80" height="6" rx="3" fill="#c9cee0" />
      <rect x="456" y="358" width="80" height="22" rx="7" fill="#f59e0b" />
    </svg>
  );
}

export function VideoVisual({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 440" className={`overflow-visible ${className}`} aria-hidden="true">
      <path d="M-240 810L-20 350C90 120 210 60 330 130s190 60 310-90l240-300" fill="none" stroke="#fbbf24" strokeWidth="56" strokeLinecap="round" opacity=".5" />
      <path d="M-170 580L-20 400C130 220 250 190 360 240s170 40 280-70l300-300" fill="none" stroke="#f59e0b" strokeWidth="22" strokeLinecap="round" opacity=".3" />
      {[
        { x: 70, y: 104, fill: "#fff" },
        { x: 386, y: 104, fill: "#fff" },
      ].map((p) => (
        <g key={p.x}>
          <rect x={p.x} y={p.y} width="144" height="256" rx="22" fill={p.fill} stroke="#c9cee0" />
          <rect x={p.x + 10} y={p.y + 10} width="124" height="180" rx="14" fill="#dfe3ef" />
          <circle cx={p.x + 72} cy={p.y + 82} r="24" fill="#8c97bd" />
          <path d={`M${p.x + 26} ${p.y + 190}c0-62 92-62 92 0z`} fill="#8c97bd" />
          <rect x={p.x + 16} y={p.y + 206} width="90" height="8" rx="4" fill="#141926" />
          <rect x={p.x + 16} y={p.y + 224} width="62" height="8" rx="4" fill="#c9cee0" />
        </g>
      ))}
      <rect x="206" y="46" width="188" height="354" rx="30" fill="#141926" />
      <rect x="215" y="55" width="170" height="336" rx="22" fill="#f59e0b" />
      <path d="M215 268c50-50 100 24 170-40v141a22 22 0 0 1-22 22H237a22 22 0 0 1-22-22z" fill="#d97706" />
      <rect x="272" y="66" width="56" height="10" rx="5" fill="#141926" />
      <circle cx="300" cy="208" r="38" fill="#fff" />
      <path d="M290 190l28 18-28 18z" fill="#f59e0b" stroke="#f59e0b" strokeWidth="4" strokeLinejoin="round" />
      <rect x="233" y="330" width="92" height="9" rx="4.5" fill="#fff" />
      <rect x="233" y="348" width="64" height="9" rx="4.5" fill="#fbbf24" />
      <rect x="233" y="371" width="134" height="5" rx="2.5" fill="#fbbf24" />
      <rect x="233" y="371" width="58" height="5" rx="2.5" fill="#fff" />
      <path d="M356 300c-9-7-14-11-14-17 0-9 11-10 14-3 3-7 14-6 14 3 0 6-5 10-14 17z" fill="#fff" />
    </svg>
  );
}
