/** 8-pointed star (two overlapping squares). Inherits colour via currentColor. */
export function StarMark({ className = 'size-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <path fill="currentColor" d="M12 1.5 22.5 12 12 22.5 1.5 12Z" />
      <path fill="currentColor" d="M19.4 4.6v14.8H4.6V4.6Z" />
    </svg>
  );
}
