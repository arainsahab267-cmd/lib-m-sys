function Character() {
  return (
    <svg className="character" viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="shirtClip">
          <rect x="62" y="110" width="76" height="98" rx="22" />
        </clipPath>
      </defs>

      <ellipse className="shadow" cx="100" cy="308" rx="52" ry="8" fill="rgba(0,0,0,0.25)" />

      <g className="char-body">
        {/* taangein */}
        <rect x="76" y="198" width="22" height="92" rx="8" fill="#1b1b1f" />
        <rect x="102" y="198" width="22" height="92" rx="8" fill="#1b1b1f" />

        {/* joote */}
        <ellipse cx="84" cy="293" rx="17" ry="8" fill="#7a4120" />
        <ellipse cx="118" cy="293" rx="17" ry="8" fill="#7a4120" />

        <rect x="92" y="96" width="16" height="20" rx="6" fill="#e9a77a" />

        
        <rect x="62" y="110" width="76" height="98" rx="22" fill="#2f7d68" />
        <g clipPath="url(#shirtClip)" stroke="#1d5646" strokeWidth="4">
          <line x1="62" y1="124" x2="138" y2="124" />
          <line x1="62" y1="138" x2="138" y2="138" />
          <line x1="62" y1="152" x2="138" y2="152" />
          <line x1="62" y1="166" x2="138" y2="166" />
          <line x1="62" y1="180" x2="138" y2="180" />
          <line x1="62" y1="194" x2="138" y2="194" />
        </g>

        {/* left haath (pocket mein) */}
        <rect x="46" y="116" width="18" height="66" rx="9" fill="#2f7d68" />
        <circle cx="58" cy="186" r="9" fill="#f6c19a" />

        {/* right haath (hilta hua) */}
        <g className="arm-wave">
          <rect x="130" y="116" width="18" height="66" rx="9" fill="#2f7d68" />
          <circle cx="139" cy="187" r="9" fill="#f6c19a" />
        </g>

        {/* kaan */}
        <circle cx="70" cy="76" r="6" fill="#e9a77a" />
        <circle cx="130" cy="76" r="6" fill="#e9a77a" />

        {/* chehra */}
        <circle cx="100" cy="72" r="30" fill="#f6c19a" />

        {/* baal */}
        <path d="M69 70 Q68 38 100 38 Q132 38 131 70 Q120 52 100 54 Q80 52 69 70Z" fill="#2b1b12" />

        {/* aankhein (palak jhapakti hain) */}
        <ellipse className="eye" cx="89" cy="76" rx="3.4" ry="4" fill="#222" />
        <ellipse className="eye" cx="111" cy="76" rx="3.4" ry="4" fill="#222" />

        {/* bhawein */}
        <path d="M82 67 Q89 63 96 67" stroke="#2b1b12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M104 67 Q111 63 118 67" stroke="#2b1b12" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* gaal aur muskurahat */}
        <circle cx="80" cy="86" r="5" fill="rgba(255,110,90,0.28)" />
        <circle cx="120" cy="86" r="5" fill="rgba(255,110,90,0.28)" />
        <path d="M89 88 Q100 99 111 88" stroke="#8a3f1d" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export default Character