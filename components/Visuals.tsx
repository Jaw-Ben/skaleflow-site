/* Illustrations purement décoratives : aucun texte, ignorées par les lecteurs d'écran. */
import { useId, type SVGProps } from "react";

/* Les trois barres du logo SkaleFlow. */
const BARS = [
  "M46 325C103 325 138 285 140 218Q141 198 160 198H188Q200 198 199 210C190 290 150 342 90 342H46A8.5 8.5 0 0 1 46 325Z",
  "M162 342C210 310 232 240 232 165V143Q232 120 255 120H273Q293 120 292 141C289 250 255 342 200 342Z",
  "M256 342C305 290 324 200 324 110V52A26.5 26.5 0 0 1 377 52V315Q377 342 350 342Z",
];

/** Le symbole SkaleFlow en volume, effet verre bleu. */
export function GlossMark(props: SVGProps<SVGSVGElement>) {
  const id = useId();
  return (
    <svg viewBox="20 10 375 350" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2=".5" y2="1">
          <stop stopColor="#8fb0ff" />
          <stop offset=".4" stopColor="#3355ff" />
          <stop offset="1" stopColor="#0a16b4" />
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff" stopOpacity=".95" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".08" />
          <stop offset="1" stopColor="#9fd0ff" stopOpacity=".8" />
        </linearGradient>
        <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        {BARS.map((d, i) => (
          <clipPath key={i} id={`${id}c${i}`}>
            <path d={d} />
          </clipPath>
        ))}
      </defs>
      {BARS.map((d, i) => (
        <g key={i} clipPath={`url(#${id}c${i})`}>
          <path d={d} fill={`url(#${id}f)`} />
          <path d={d} fill="none" stroke="#050c78" strokeWidth="22" opacity=".55" filter={`url(#${id}b)`} transform="translate(-7 -9)" />
          <path d={d} fill="none" stroke="#8fd3ff" strokeWidth="13" opacity=".9" filter={`url(#${id}b)`} transform="translate(5 7)" />
          <path d={d} fill="none" stroke={`url(#${id}s)`} strokeWidth="3.5" />
        </g>
      ))}
      <g fill="#fff" filter={`url(#${id}b)`} opacity=".75">
        <ellipse cx="166" cy="222" rx="9" ry="16" />
        <ellipse cx="258" cy="156" rx="9" ry="26" />
        <ellipse cx="346" cy="82" rx="9" ry="40" />
      </g>
    </svg>
  );
}

export function WebVisual({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 640 440" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#f1f3f9" />
          <stop offset=".5" stopColor="#b9c1d3" />
          <stop offset="1" stopColor="#7d879f" />
        </linearGradient>
        <linearGradient id={`${id}p`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#dfe7ff" />
          <stop offset="1" stopColor="#f7f9ff" />
        </linearGradient>
        <filter id={`${id}d`} x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#0c1a66" floodOpacity=".28" />
        </filter>
      </defs>

      <g filter={`url(#${id}d)`}>
        <rect x="62" y="40" width="470" height="306" rx="18" fill="#0c1330" />
        <path d="M14 346h566v6q0 16-20 16H34q-20 0-20-16z" fill={`url(#${id}m)`} />
        <path d="M250 346h94q-2 9-12 9h-70q-10 0-12-9z" fill="#8f99b1" />
      </g>
      <rect x="73" y="51" width="448" height="284" rx="9" fill="#fff" />
      <path d="M73 60a9 9 0 0 1 9-9h430a9 9 0 0 1 9 9v163H73z" fill={`url(#${id}p)`} />

      <rect x="94" y="68" width="46" height="9" rx="4.5" fill="#0f1733" />
      <g fill="#aeb8d3">
        <rect x="246" y="70" width="28" height="5" rx="2.5" />
        <rect x="286" y="70" width="28" height="5" rx="2.5" />
        <rect x="326" y="70" width="28" height="5" rx="2.5" />
      </g>
      <rect x="452" y="64" width="48" height="17" rx="8.5" fill="#2b46f0" />

      <rect x="94" y="108" width="176" height="17" rx="8.5" fill="#0f1733" />
      <rect x="94" y="133" width="128" height="17" rx="8.5" fill="#2b46f0" />
      <rect x="94" y="164" width="150" height="6" rx="3" fill="#b4bdd6" />
      <rect x="94" y="177" width="116" height="6" rx="3" fill="#b4bdd6" />
      <rect x="94" y="195" width="70" height="19" rx="9.5" fill="#0f1733" />
      <GlossMark x="300" y="86" width="160" height="150" />

      {[94, 234, 374].map((x) => (
        <g key={x}>
          <rect x={x} y="242" width="126" height="76" rx="10" fill="#fff" stroke="#dfe4f0" />
          <rect x={x + 12} y="254" width="20" height="20" rx="6" fill="#e6ebfa" />
          <circle cx={x + 22} cy="264" r="4" fill="#2b46f0" />
          <rect x={x + 12} y="284" width="66" height="6" rx="3" fill="#0f1733" />
          <rect x={x + 12} y="297" width="92" height="5" rx="2.5" fill="#cbd3e6" />
        </g>
      ))}

      <g filter={`url(#${id}d)`}>
        <rect x="482" y="150" width="128" height="256" rx="24" fill="#0c1330" />
      </g>
      <rect x="489" y="157" width="114" height="242" rx="18" fill={`url(#${id}p)`} />
      <rect x="526" y="164" width="40" height="9" rx="4.5" fill="#0c1330" />
      <rect x="502" y="190" width="76" height="10" rx="5" fill="#0f1733" />
      <rect x="502" y="206" width="54" height="10" rx="5" fill="#2b46f0" />
      <rect x="502" y="226" width="80" height="5" rx="2.5" fill="#b4bdd6" />
      <GlossMark x="506" y="242" width="82" height="76" />
      <rect x="502" y="332" width="88" height="22" rx="11" fill="#2b46f0" />
      <rect x="502" y="364" width="88" height="24" rx="8" fill="#fff" />
    </svg>
  );
}

export function VideoVisual({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 640 440" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2=".6" y2="1">
          <stop stopColor="#7f9bff" />
          <stop offset=".45" stopColor="#2b46f0" />
          <stop offset="1" stopColor="#0a1480" />
        </linearGradient>
        <linearGradient id={`${id}p`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#cfdaff" />
          <stop offset="1" stopColor="#eef2ff" />
        </linearGradient>
        <filter id={`${id}d`} x="-30%" y="-20%" width="160%" height="150%">
          <feDropShadow dx="0" dy="16" stdDeviation="15" floodColor="#0c1a66" floodOpacity=".26" />
        </filter>
      </defs>

      {[
        { x: 72, r: -8, cx: 146 },
        { x: 420, r: 8, cx: 494 },
      ].map((c) => (
        <g key={c.x} transform={`rotate(${c.r} ${c.cx} 230)`}>
          <rect x={c.x} y="98" width="148" height="262" rx="24" fill="#fff" filter={`url(#${id}d)`} />
          <rect x={c.x + 9} y="107" width="130" height="188" rx="17" fill={`url(#${id}p)`} />
          <circle cx={c.cx} cy="178" r="25" fill="#7d93ee" />
          <path d={`M${c.x + 28} 295c0-64 92-64 92 0z`} fill="#7d93ee" />
          <rect x={c.x + 17} y="311" width="88" height="8" rx="4" fill="#0f1733" />
          <rect x={c.x + 17} y="329" width="60" height="7" rx="3.5" fill="#cbd3e6" />
        </g>
      ))}

      <rect x="218" y="24" width="204" height="386" rx="36" fill="#0c1330" filter={`url(#${id}d)`} />
      <rect x="227" y="33" width="186" height="368" rx="28" fill={`url(#${id}v)`} />
      <rect x="290" y="44" width="60" height="13" rx="6.5" fill="#0c1330" />
      <GlossMark x="244" y="78" width="160" height="150" opacity=".9" />
      <circle cx="320" cy="214" r="35" fill="#fff" />
      <path d="M311 198l26 16-26 16z" fill="#2b46f0" stroke="#2b46f0" strokeWidth="4" strokeLinejoin="round" />
      <path d="M387 268c-11-8-17-13-17-20 0-10 13-12 17-3 4-9 17-7 17 3 0 7-6 12-17 20z" fill="#fff" />
      <path d="M373 288h28a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4h-15l-8 7v-7h-5a4 4 0 0 1-4-4v-15a4 4 0 0 1 4-4z" fill="#fff" />
      <rect x="244" y="330" width="100" height="10" rx="5" fill="#fff" />
      <rect x="244" y="349" width="72" height="8" rx="4" fill="#9db0ff" />
      <rect x="244" y="376" width="152" height="5" rx="2.5" fill="#fff" opacity=".35" />
      <rect x="244" y="376" width="66" height="5" rx="2.5" fill="#fff" />
    </svg>
  );
}
