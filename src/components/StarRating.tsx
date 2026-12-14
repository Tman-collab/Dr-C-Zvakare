import { Star } from 'lucide-react';

interface StarRatingProps {
  rating?: number;
  size?: 'sm' | 'md';
}

export function StarRating({ rating = 5, size = 'sm' }: StarRatingProps) {
  const iconClass = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.4;

  return (
    <div className="flex items-center gap-0.5 text-amber-500" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((index) => {
        if (index <= fullStars) {
          return <Star key={index} className={`${iconClass} fill-amber-500 text-amber-500`} />;
        }
        if (index === fullStars + 1 && hasHalf) {
          return (
            <span key={index} className={`relative inline-block ${iconClass}`}>
              <Star className={`${iconClass} text-amber-200 fill-amber-200`} />
              <span className="absolute inset-0 overflow-hidden w-1/2">
                <Star className={`${iconClass} fill-amber-500 text-amber-500`} />
              </span>
            </span>
          );
        }
        return <Star key={index} className={`${iconClass} text-amber-200`} />;
      })}
    </div>
  );
}
