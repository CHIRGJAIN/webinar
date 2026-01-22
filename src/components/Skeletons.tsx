import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
}

export function EventCardSkeleton({ className }: SkeletonProps) {
  return (
    <div className={cn("card-elevated overflow-hidden", className)}>
      <div className="aspect-video shimmer" />
      <div className="p-4 space-y-3">
        <div className="h-5 w-3/4 shimmer rounded" />
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full shimmer" />
          <div className="h-4 w-24 shimmer rounded" />
        </div>
        <div className="flex gap-3">
          <div className="h-3 w-20 shimmer rounded" />
          <div className="h-3 w-16 shimmer rounded" />
        </div>
        <div className="flex items-center justify-between pt-3 border-t">
          <div className="h-4 w-16 shimmer rounded" />
          <div className="h-6 w-12 shimmer rounded" />
        </div>
      </div>
    </div>
  );
}

export function EventCardSkeletonGrid({ count = 8, className }: { count?: number; className?: string }) {
  return (
    <div className={cn("grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <EventCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function HostCardSkeleton({ className }: SkeletonProps) {
  return (
    <div className={cn("card-elevated p-4", className)}>
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full shimmer" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-24 shimmer rounded" />
          <div className="h-3 w-32 shimmer rounded" />
        </div>
      </div>
    </div>
  );
}

export function CategorySkeleton({ className }: SkeletonProps) {
  return (
    <div className={cn("h-10 w-24 shimmer rounded-full", className)} />
  );
}

export function TextSkeleton({ className, lines = 3 }: SkeletonProps & { lines?: number }) {
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <div 
          key={i} 
          className="h-4 shimmer rounded"
          style={{ width: `${Math.random() * 40 + 60}%` }}
        />
      ))}
    </div>
  );
}
