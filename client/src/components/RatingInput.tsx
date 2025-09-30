import { Star } from 'lucide-react';
import { useState } from 'react';

interface RatingInputProps {
  value: number;
  onChange: (value: number) => void;
  max?: number;
}

export default function RatingInput({ value, onChange, max = 5 }: RatingInputProps) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex gap-1" data-testid="input-rating">
      {[...Array(max)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <button
            key={ratingValue}
            type="button"
            onClick={() => onChange(ratingValue)}
            onMouseEnter={() => setHover(ratingValue)}
            onMouseLeave={() => setHover(0)}
            className="transition-transform hover:scale-110"
            data-testid={`button-star-${ratingValue}`}
          >
            <Star
              className={`w-8 h-8 transition-colors ${
                ratingValue <= (hover || value)
                  ? 'fill-signal-fair text-signal-fair'
                  : 'fill-transparent text-muted-foreground'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
