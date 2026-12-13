import { Link, useNavigate } from 'react-router-dom';
import { Heart, Eye, ShoppingCart, Scale } from 'lucide-react';
import { useStore } from '../store/useStore';
import RatingStars from './ui/RatingStars';
import PriceDisplay from './ui/PriceDisplay';
import SafeImage from './ui/SafeImage';
import { authService } from '../services/authService';

export default function ProductCard({ product, onQuickView }){
  const navigate = useNavigate();
  const { toggleWishlist, isWishlisted, addToCart, toggleCompare, compare, pushToast } = useStore();
  const wish = isWishlisted(product.id);
  const inCompare = compare.includes(product.id);
  const lowStock = product.stock>0 && product.stock<15;

  const handleAddToCart = (e)=>{
    e?.preventDefault?.();
    e?.stopPropagation?.();
    if(product.stock===0){ pushToast('Out of stock','info'); return; }
    const user = authService.getCurrentUser();
    if(!user){
      pushToast('Please login to add items to cart. Register first if you are new.','info');
      navigate('/login', { state: { from: '/cart', msg: 'Please login to add to cart. Without Sign Up you cannot login, and without login you cannot order.' } });
      return;
    }
    addToCart(product);
  };

  const handleWishlist = (e)=>{
    e?.preventDefault?.();
    e?.stopPropagation?.();
    const user = authService.getCurrentUser();
    if(!user){
      pushToast('Please login to use wishlist. Register first if you are new.','info');
      navigate('/login', { state: { from: '/wishlist', msg: 'Please login to use wishlist. Register first if you are new.' } });
      return;
    }
    toggleWishlist(product.id);
  };

  return (
    <div className="group relative bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:shadow-[0_8px_28px_rgba(0,0,0,0.08)] transition-all flex flex-col">
      {/* image - realistic natural internet photo with fallback */}
      <div className="relative aspect-square bg-zinc-50 dark:bg-zinc-800 overflow-hidden">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <SafeImage src={product.images?.[0]} alt={product.name} product={product} className="w-full h-full object-cover group-hover:scale-[1.04] transition duration-500" fallbackText={product.name} />
        </Link>
        {/* badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.discountPercentage>0 && <span className="text-[11px] font-bold px-2 py-1 rounded-full bg-red-500 text-white">{product.discountPercentage}% OFF</span>}
          {product.newArrival && <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-emerald-500 text-white tracking-widest">NEW</span>}
          {product.bestseller && <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-sky-600 text-white tracking-widest">BESTSELLER</span>}
        </div>
        {/* top actions */}
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          <button onClick={handleWishlist} aria-label="wishlist" className={`w-8 h-8 grid place-items-center rounded-full backdrop-blur border shadow-sm ${wish?'bg-red-500 border-red-500 text-white':'bg-white/90 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300'} hover:scale-105 transition`}>
            <Heart size={14} className={wish?'fill-white':''}/>
          </button>
          <button onClick={()=> toggleCompare(product.id)} aria-label="compare" className={`w-8 h-8 grid place-items-center rounded-full backdrop-blur border ${inCompare?'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900':'bg-white/90 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700'} text-xs`}>
            <Scale size={14}/>
          </button>
        </div>
        {/* quick actions on hover */}
        <div className="absolute inset-x-2 bottom-2 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition">
          <button onClick={()=> onQuickView?.(product)} className="flex-1 h-8 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold flex items-center justify-center gap-1"><Eye size={13}/> Quick View</button>
        </div>
        {!product.stock && <span className="absolute inset-0 bg-white/70 dark:bg-zinc-900/70 grid place-items-center text-sm font-semibold text-zinc-600 dark:text-zinc-300">Out of Stock</span>}
      </div>

      <div className="p-3 flex flex-col gap-1.5 flex-1">
        <p className="text-[11px] font-semibold tracking-widest text-sky-600 dark:text-sky-400 uppercase">{product.brand}</p>
        <Link to={`/product/${product.id}`} className="text-[14px] font-semibold leading-tight line-clamp-2 text-zinc-900 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 min-h-[36px]">{product.name}</Link>
        <RatingStars rating={product.rating} reviewCount={product.reviewCount} size={12}/>
        <div className="mt-1"><PriceDisplay price={product.price} originalPrice={product.originalPrice} discountPercentage={product.discountPercentage}/></div>
        <div className="flex items-center gap-2 text-[11px] mt-1">
          <span className={`px-2 py-0.5 rounded-full border text-[11px] font-medium ${product.stock===0?'bg-red-50 text-red-600 border-red-200 dark:bg-red-950/40': lowStock?'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40':'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40'}`}>
            {product.stock===0?'Out of stock': lowStock?`Only ${product.stock} left`:'In stock'}
          </span>
          <span className="text-zinc-400">• Free delivery</span>
        </div>
        <button onClick={handleAddToCart} disabled={product.stock===0} className="mt-2 w-full h-9 rounded-full bg-sky-600 hover:bg-sky-700 text-white dark:bg-sky-600 dark:hover:bg-sky-700 text-sm font-semibold flex items-center justify-center gap-2 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed ring-1 ring-sky-600">
          <ShoppingCart size={14}/> Add to Cart
        </button>
        {/* subtle hint for guests */}
        {!authService.getCurrentUser() && <p className="text-[11px] text-center text-zinc-500 mt-1">Login required to order</p>}
      </div>
    </div>
  );
}
