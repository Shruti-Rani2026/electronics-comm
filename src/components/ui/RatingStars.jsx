import { Star } from 'lucide-react';
export default function RatingStars({ rating=0, reviewCount, size=14, showCount=true }){
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1,2,3,4,5].map(i=>(
          <Star key={i} size={size} className={i<=Math.round(rating)?'fill-amber-400 text-amber-400':'text-zinc-300 dark:text-zinc-600'} />
        ))}
      </div>
      <span className="text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">{rating.toFixed(1)}</span>
      {showCount && reviewCount!=null && <span className="text-[12px] text-zinc-500 dark:text-zinc-400">({reviewCount.toLocaleString('en-IN')})</span>}
    </div>
  );
}
