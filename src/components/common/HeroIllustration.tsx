/**
 * Original hero illustration: an open book on a folding stand (rehal) beneath an
 * arch, beside a small stack of books. Purely decorative, drawn in the site palette.
 * No people are depicted, so nothing misrepresents the academy's teachers.
 */
export function HeroIllustration({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 480 520" role="img" aria-label={label} className="h-auto w-full">
      {/* soft background disc */}
      <circle cx="240" cy="290" r="205" fill="#E8F3FC" />
      <circle cx="240" cy="290" r="205" fill="none" stroke="#DCEBFA" strokeWidth="2" />

      {/* arch: outer frame + inner panel */}
      <path d="M80 470V240a160 160 0 0 1 320 0v230Z" fill="#E6F4EA" stroke="#285943" strokeWidth="2" />
      <path d="M106 470V244a134 134 0 0 1 268 0v226Z" fill="#FAFAF8" stroke="#285943" strokeOpacity=".35" strokeWidth="1.5" />

      {/* star ornament at the top of the arch */}
      <g transform="translate(240 150)">
        <path d="M0-26 26 0 0 26-26 0Z" fill="#DDEBDD" stroke="#285943" strokeWidth="1.5" />
        <path d="M18.4-18.4V18.4H-18.4V-18.4Z" fill="#E6F4EA" stroke="#285943" strokeWidth="1.5" />
        <circle r="6" fill="#285943" />
      </g>

      {/* faint lattice lines inside the arch */}
      <g stroke="#285943" strokeOpacity=".12" strokeWidth="1.5">
        <path d="M150 230 240 200 330 230" fill="none" />
        <path d="M130 270 240 232 350 270" fill="none" />
      </g>

      {/* rehal (folding Quran stand) */}
      <g stroke="#285943" strokeWidth="9" strokeLinecap="round">
        <path d="M190 470 290 392" />
        <path d="M290 470 190 392" />
      </g>

      {/* open book */}
      <path d="M240 330Q190 312 138 324V398Q190 386 240 404Z" fill="#fff" stroke="#285943" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M240 330Q290 312 342 324V398Q290 386 240 404Z" fill="#fff" stroke="#285943" strokeWidth="2.5" strokeLinejoin="round" />
      <g stroke="#DDEBDD" strokeWidth="3" strokeLinecap="round">
        <path d="M158 344Q190 338 222 348" fill="none" />
        <path d="M158 360Q190 354 222 364" fill="none" />
        <path d="M158 376Q190 370 222 380" fill="none" />
        <path d="M258 348Q290 338 322 344" fill="none" />
        <path d="M258 364Q290 354 322 360" fill="none" />
        <path d="M258 380Q290 370 322 376" fill="none" />
      </g>

      {/* stack of books */}
      <g stroke="#285943" strokeWidth="2" strokeLinejoin="round">
        <rect x="304" y="446" width="84" height="24" rx="4" fill="#F9DDE8" />
        <rect x="312" y="422" width="70" height="24" rx="4" fill="#DCEBFA" />
        <rect x="308" y="398" width="76" height="24" rx="4" fill="#DDEBDD" />
      </g>
      <g stroke="#285943" strokeOpacity=".4" strokeWidth="2" strokeLinecap="round">
        <path d="M316 458H376" />
        <path d="M324 434H372" />
        <path d="M320 410H372" />
      </g>

      {/* floor line */}
      <path d="M62 470H418" stroke="#285943" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />

      {/* small stars */}
      <g fill="#285943" fillOpacity=".35">
        <circle cx="92" cy="150" r="3" />
        <circle cx="400" cy="120" r="3" />
        <circle cx="430" cy="210" r="2" />
        <circle cx="60" cy="260" r="2" />
      </g>
    </svg>
  );
}
