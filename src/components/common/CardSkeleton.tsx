/** Loading placeholder for card grids. */
export function CardSkeletons({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-60 animate-pulse rounded-3xl bg-paper ring-1 ring-line" />
      ))}
    </div>
  );
}
