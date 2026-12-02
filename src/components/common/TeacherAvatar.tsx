import { UserRound } from 'lucide-react';
import { cn } from '@/utils/cn';

/** Teacher photo, or a neutral avatar when no real photo has been provided. */
export function TeacherAvatar({ photo, alt, className }: { photo?: string; alt: string; className?: string }) {
  if (photo) {
    return <img src={photo} alt={alt} loading="lazy" className={cn('object-cover', className)} />;
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn('flex items-center justify-center bg-mist text-primary/70', className)}
    >
      <UserRound aria-hidden="true" className="size-1/2" strokeWidth={1.5} />
    </div>
  );
}
