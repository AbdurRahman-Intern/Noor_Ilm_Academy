import { useId } from 'react';

/**
 * Subtle repeating 8-pointed star (two overlapping squares), a classic geometric
 * motif. Drawn with currentColor so the parent controls colour and opacity,
 * e.g. <IslamicPattern className="text-primary opacity-[0.05]" />.
 */
export function IslamicPattern({ className = '', size = 64 }: { className?: string; size?: number }) {
  const id = `pattern-${useId().replace(/:/g, '')}`;
  const c = size / 2;
  const r = size / 2;
  const d = r * 0.7071; // half-diagonal of the rotated square
  return (
    <svg aria-hidden="true" focusable="false" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}>
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          <path
            d={`M${c} 0 L${size} ${c} L${c} ${size} L0 ${c} Z M${c + d} ${c - d} L${c + d} ${c + d} L${c - d} ${c + d} L${c - d} ${c - d} Z`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx={c} cy={c} r={size * 0.06} fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
