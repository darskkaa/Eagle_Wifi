import { useState } from 'react';
import RatingInput from '../RatingInput';

export default function RatingInputExample() {
  const [rating, setRating] = useState(3);

  return (
    <div className="space-y-2">
      <RatingInput value={rating} onChange={setRating} />
      <p className="text-sm text-muted-foreground">Selected: {rating} stars</p>
    </div>
  );
}
