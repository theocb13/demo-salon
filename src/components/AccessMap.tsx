// Plan d'accès illustratif (adresse fictive) : SVG léger, aucune carte externe à charger.
export default function AccessMap({ label, landmarks }: { label: string; landmarks: [string, string] }) {
  return (
    <figure className="relative overflow-hidden bg-paper border border-jet/15">
      <svg viewBox="0 0 600 420" className="block h-auto w-full" role="img" aria-label={`Plan d'accès illustratif : ${label}`}>
        <rect width="600" height="420" fill="#f3f0ea" />
        {/* mer */}
        <path d="M0 330 C120 300 220 350 330 322 S520 300 600 316 V420 H0Z" fill="#e2ded6" />
        <path d="M0 352 C140 330 230 372 340 348 S520 330 600 342" fill="none" stroke="#cfcac0" strokeWidth="2" />
        {/* parc */}
        <rect x="70" y="60" width="130" height="90" rx="0" fill="#e6e2da" />
        <circle cx="105" cy="95" r="10" fill="#d6d1c7" />
        <circle cx="150" cy="118" r="13" fill="#d6d1c7" />
        <circle cx="175" cy="84" r="8" fill="#d6d1c7" />
        {/* îlots */}
        <g fill="#e9e5dd">
          <rect x="230" y="60" width="120" height="90" rx="0" />
          <rect x="380" y="60" width="150" height="90" rx="0" />
          <rect x="70" y="180" width="130" height="100" rx="0" />
          <rect x="230" y="180" width="120" height="100" rx="0" />
          <rect x="380" y="180" width="150" height="100" rx="0" />
        </g>
        {/* rues */}
        <g stroke="#ffffff" strokeLinecap="round">
          <path d="M40 165 H570" strokeWidth="16" />
          <path d="M215 30 V300" strokeWidth="12" />
          <path d="M365 30 V300" strokeWidth="12" />
          <path d="M40 295 C200 290 400 300 570 292" strokeWidth="14" />
          <path d="M545 30 V300" strokeWidth="8" />
        </g>
        <path d="M60 165 H560" stroke="#d6d1c7" strokeWidth="1.5" strokeDasharray="6 8" />
        {/* légendes */}
        <g fontFamily="ui-sans-serif, system-ui" fontSize="13" fill="#57534e" fontWeight="600" letterSpacing="1.5">
          <text x="85" y="140">PARC</text>
          <text x="250" y="380">{landmarks[1].toUpperCase()}</text>
          <text x="392" y="250">{landmarks[0].toUpperCase()}</text>
        </g>
        {/* parking */}
        <g transform="translate(232 196)">
          <rect width="26" height="26" rx="0" fill="#121110" />
          <text x="13" y="19" textAnchor="middle" fontFamily="ui-sans-serif, system-ui" fontSize="16" fontWeight="700" fill="#fff">P</text>
        </g>
        {/* repère */}
        <g transform="translate(365 165)">
          <circle r="34" fill="#c8381a" opacity="0.15">
            <animate attributeName="r" values="18;38;18" dur="2.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.35;0;0.35" dur="2.6s" repeatCount="indefinite" />
          </circle>
          <path d="M0 0 C-14 -18 -20 -26 -20 -38 a20 20 0 0 1 40 0 c0 12 -6 20 -20 38Z" fill="#121110" />
          <circle cy="-38" r="7" fill="#f8f6f1" />
        </g>
      </svg>
      <figcaption className="absolute top-4 left-4 kicker bg-jet px-3 py-2 text-bone">{label}</figcaption>
    </figure>
  );
}
