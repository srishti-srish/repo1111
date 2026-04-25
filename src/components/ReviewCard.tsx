import { Star, Quote } from 'lucide-react';
import { Review } from '../types';

interface Props {
  review: Review;
}

export default function ReviewCard({ review }: Props) {
  return (
    <div className="bg-brand-muted p-10 border border-brand-border relative h-full flex flex-col">
      <div className="flex mb-6 text-brand-accent gap-0.5">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-lg">★</span>
        ))}
      </div>
      <p className="text-slate-700 italic font-light leading-relaxed mb-8 flex-grow">
        "{review.comment}"
      </p>
      <div className="flex items-center pt-6 border-t border-brand-border mt-auto">
        <div>
          <h4 className="font-bold text-[11px] uppercase tracking-widest">{review.userName}</h4>
          <p className="text-[10px] text-slate-400 uppercase tracking-tight mt-1">{review.date}</p>
        </div>
      </div>
    </div>
  );
}
