import { fmtPrice } from '../../utils/format';
export default function PriceDisplay({ price, originalPrice, discountPercentage, size='default' }){
  const large = size==='large';
  return (
    <div className="flex items-baseline flex-wrap gap-2">
      <span className={large?'text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white':'text-[16px] font-bold text-zinc-900 dark:text-white'}>{fmtPrice(price)}</span>
      {originalPrice && originalPrice>price && <>
        <span className="text-[13px] line-through text-zinc-400">{fmtPrice(originalPrice)}</span>
        {discountPercentage>0 && <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">{discountPercentage}% OFF</span>}
      </>}
    </div>
  );
}
