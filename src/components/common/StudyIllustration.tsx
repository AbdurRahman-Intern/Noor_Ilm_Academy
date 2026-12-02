/** Original illustration for the intro section: a laptop (online class) beside books. */
export function StudyIllustration({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 480 380" role="img" aria-label={label} className="h-auto w-full">
      <rect x="0" y="0" width="480" height="380" rx="32" fill="#E6F4EA" />

      {/* laptop screen */}
      <rect x="110" y="62" width="260" height="170" rx="14" fill="#fff" stroke="#285943" strokeWidth="2.5" />
      <rect x="124" y="76" width="232" height="142" rx="8" fill="#FAFAF8" />

      {/* arch window on the screen */}
      <path d="M200 210V150a40 40 0 0 1 80 0v60Z" fill="#E8F3FC" stroke="#285943" strokeWidth="2" />
      <g transform="translate(240 148)">
        <path d="M0-12 12 0 0 12-12 0Z" fill="#fff" stroke="#285943" strokeWidth="1.5" />
        <circle r="3" fill="#285943" />
      </g>
      {/* text lines on the screen */}
      <g stroke="#DDEBDD" strokeWidth="5" strokeLinecap="round">
        <path d="M138 100H182" />
        <path d="M138 116H172" />
        <path d="M300 100H342" />
        <path d="M310 116H342" />
        <path d="M138 190H172" />
        <path d="M308 190H342" />
      </g>

      {/* laptop base */}
      <path d="M86 232H394L378 256a10 10 0 0 1-9 6H111a10 10 0 0 1-9-6Z" fill="#DDEBDD" stroke="#285943" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M216 236H264" stroke="#285943" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />

      {/* books */}
      <g stroke="#285943" strokeWidth="2" strokeLinejoin="round">
        <rect x="52" y="300" width="112" height="26" rx="4" fill="#F9DDE8" />
        <rect x="62" y="274" width="92" height="26" rx="4" fill="#DCEBFA" />
        <rect x="58" y="248" width="100" height="26" rx="4" fill="#fff" />
      </g>

      {/* cup */}
      <g stroke="#285943" strokeWidth="2" strokeLinejoin="round">
        <path d="M340 300h52v18a18 18 0 0 1-18 18h-16a18 18 0 0 1-18-18Z" fill="#fff" />
        <path d="M392 306h6a10 10 0 0 1 0 20h-8" fill="none" />
      </g>

      <path d="M30 336H450" stroke="#285943" strokeOpacity=".3" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
