import { Star } from 'lucide-react';

interface StatBadgeProps {
  rating: number;
  label: string;
  className?: string;
}

export function StatBadge({
  rating,
  label,
  className = '',
}: StatBadgeProps) {
  return (
    <div className={`text-center animate-fade-in-up ${className}`}>
      <div className="flex items-center justify-center gap-2 mb-2">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className="w-5 h-5 fill-luxury-gold text-luxury-gold"
          />
        ))}
      </div>
      <p className="text-xl font-semibold text-white">
        {rating.toFixed(1)}
      </p>
      <p className="text-gray-400 text-sm mt-1">{label}</p>
    </div>
  );
}
