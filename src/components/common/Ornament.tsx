import { StarMark } from './StarMark';

/** Small ornamental divider: line, star, line. Symmetric, so it is identical in RTL. */
export function Ornament({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex w-40 items-center gap-3 text-primary/60 ${className}`}>
      <span className="h-px flex-1 bg-primary/25" />
      <StarMark className="size-3.5" />
      <span className="h-px flex-1 bg-primary/25" />
    </div>
  );
}
