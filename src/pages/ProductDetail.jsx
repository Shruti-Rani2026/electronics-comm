import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Truck, ShieldCheck, RotateCcw, Star, Minus, Plus, Scale } from 'lucide-react';
import { getProductById, products } from '../data/products';
import { useStore } from '../store/useStore';
import SafeImage from '../components/ui/SafeImage';
import RatingStars from '../components/ui/RatingStars';
import PriceDisplay from '../components/ui/PriceDisplay';
import ProductCard from '../components/ProductCard';
import { fmtPrice } from '../utils/format';
import { authService } from '../services/authService';

export default function ProductDetail(){
  const { id } = useParams();
  const navigate = useNavigate();
  const p = getProductById(id);
  const [qty,setQty]=useState(1);
  const [color,setColor]=useState(p?.colors?.[0]);
  const [activeImg,setActiveImg]=useState(0);
  const { addToCart, toggleWishlist, isWishlisted, toggleCompare, pushToast } = useStore();
  const [tab,setTab]=useState('description');
  if(!p) return <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-10"><p className="font-semibold">Product not found.</p><Link to="/shop" className="text-sky-600 hover:underline text-sm">Back to shop</Link></div>;

  const related = products.filter(x=> x.category===p.category && x.id!==p.id).slice(0,4);
  const wish = isWishlisted(p.id);
  const requireLogin = ()=>{
    const u = authService.getCurrentUser();
    if(!u){
      pushToast('Please Sign Up / Login to order. Register first if you are new.','info');
      navigate('/login', { state: { from: `/product/${p.id}` } });
      return false;
    }
    return true;
  };
  const handleAddToCart = ()=>{
    if(p.stock===0) return;
    if(!requireLogin()) return;
    addToCart(p,{qty, color});
  };
  const handleBuyNow=()=>{
    if(!requireLogin()) return;
    addToCart(p,{qty, color});
    navigate('/checkout');
  };
  const handleWishlistDetail = ()=>{
    const u = authService.getCurrentUser();
    if(!u){
      pushToast('Please login to use wishlist. Register first if you are new.','info');
      navigate('/login', { state: { from: `/product/${p.id}`, msg: 'Please login to use wishlist.' } });
      return;
    }
    toggleWishlist(p.id);
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-6">
      <div className="text-sm text-zinc-500 flex items-center gap-2 flex-wrap"><Link to="/" className="hover:underline">Home</Link> / <Link to="/shop" className="hover:underline">Shop</Link> / <span className="text-zinc-900 dark:text-white font-medium">{p.name}</span></div>

      <div className="mt-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
        {/* gallery - realistic natural photos */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
          <div className="aspect-square rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-800">
            <SafeImage src={p.images?.[activeImg]} alt={p.name} product={p} className="w-full h-full object-contain p-6 hover:scale-[1.03] transition" fallbackText={p.name} />
          </div>
          <div className="mt-3 flex gap-2 overflow-auto">
            {(p.images || []).map((img,i)=>(
              <button key={i} onClick={()=> setActiveImg(i)} className={`w-20 h-20 shrink-0 rounded-xl overflow-hidden border-2 ${activeImg===i?'border-zinc-900 dark:border-white':'border-zinc-200 dark:border-zinc-800'}`}>
                <SafeImage src={img} alt={p.name} product={p} className="w-full h-full object-cover" fallbackText={p.name} />
              </button>
            ))}
          </div>
        </div>

        {/* info */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 md:p-6">
          <p className="text-xs font-bold tracking-widest text-sky-600">{p.brand.toUpperCase()}</p>
          <h1 className="mt-1 text-[22px] md:text-[26px] font-extrabold leading-tight">{p.name}</h1>
          <div className="mt-2 flex items-center gap-3">
            <RatingStars rating={p.rating} reviewCount={p.reviewCount}/>
            <span className={`text-xs px-2 py-1 rounded-full border font-semibold ${p.stock>0?'bg-emerald-50 text-emerald-700 border-emerald-200':'bg-red-50 text-red-600 border-red-200'}`}>{p.stock>0?'In stock':'Out of stock'}</span>
          </div>

          <div className="mt-4"><PriceDisplay price={p.price} originalPrice={p.originalPrice} discountPercentage={p.discountPercentage} size="large"/></div>
          <p className="text-xs text-zinc-500 mt-2">Inclusive of all taxes • EMI from {fmtPrice(Math.round(p.price/12))}/mo. • Free delivery</p>

          <div className="mt-5">
            <p className="text-sm font-semibold">Color</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {p.colors.map(c=>(
                <button key={c} onClick={()=> setColor(c)} className={`px-3 py-1.5 rounded-full border text-sm font-medium ${color===c?'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border-zinc-900':'bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700'}`}>{c}</button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <div className="flex items-center rounded-full border border-zinc-200 dark:border-zinc-800 overflow-hidden">
              <button onClick={()=> setQty(Math.max(1,qty-1))} className="w-9 h-9 grid place-items-center hover:bg-zinc-50 dark:hover:bg-zinc-800"><Minus size={14}/></button>
              <span className="w-10 text-center text-sm font-semibold">{qty}</span>
              <button onClick={()=> setQty(Math.min(p.stock, qty+1))} className="w-9 h-9 grid place-items-center hover:bg-zinc-50 dark:hover:bg-zinc-800"><Plus size={14}/></button>
            </div>
            <span className="text-xs text-zinc-500">Delivery by {new Date(Date.now()+3*86400000).toLocaleDateString('en-IN',{day:'numeric',month:'short'})} • <span className="text-emerald-600 font-semibold">Free</span></span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button onClick={handleAddToCart} disabled={p.stock===0} className="h-11 rounded-full bg-sky-600 hover:bg-sky-700 text-white font-semibold inline-flex items-center justify-center gap-2 shadow-sm disabled:opacity-40"><ShoppingCart size={16}/> Add to Cart</button>
            <button onClick={handleBuyNow} className="h-11 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold grid place-items-center hover:bg-black dark:hover:bg-zinc-100">Buy Now</button>
          </div>
          {!authService.getCurrentUser() && <p className="text-xs text-center text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mt-3">Please login to add to cart & order. New user? <Link to="/register" className="underline font-semibold">Sign Up</Link> first.</p>}
          <div className="mt-3 flex gap-2">
            <button onClick={handleWishlistDetail} className={`flex-1 h-10 rounded-full border font-semibold inline-flex items-center justify-center gap-2 ${wish?'bg-red-50 border-red-200 text-red-600':'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800'}`}><Heart size={14} className={wish?'fill-red-500 text-red-500':''}/> {wish?'Wishlisted':'Wishlist'}</button>
            <button onClick={()=> toggleCompare(p.id)} className="flex-1 h-10 rounded-full border font-semibold inline-flex items-center justify-center gap-2 bg-white dark:bg-zinc-900"><Scale size={14}/> Compare</button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 text-center">
            {[{icon:Truck,label:'Fast Delivery'},{icon:ShieldCheck,label:'Secure Payment'},{icon:RotateCcw,label:'7-Day Returns'}].map(({icon:Icon,label})=>(
              <div key={label} className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-3">
                <Icon size={16} className="mx-auto text-zinc-700 dark:text-zinc-300"/><p className="text-xs font-semibold mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* tabs */}
      <div className="mt-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex gap-1 p-1 overflow-auto border-b border-zinc-200 dark:border-zinc-800">
          {[
            ['description','Description'],
            ['specs','Specifications'],
            ['features','Features'],
            ['box','What\'s in the Box'],
            ['reviews','Reviews'],
          ].map(([k,label])=>(
            <button key={k} onClick={()=> setTab(k)} className={`shrink-0 px-4 h-9 rounded-full text-sm font-semibold ${tab===k?'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900':'hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>{label}</button>
          ))}
        </div>
        <div className="p-6 text-sm leading-relaxed">
          {tab==='description' && <p className="text-zinc-600 dark:text-zinc-300">{p.description} Experience premium build quality, cutting-edge performance and thoughtful design tailored for everyday excellence. This product is covered by manufacturer warranty and ElectronicX authenticity guarantee.</p>}
          {tab==='specs' && (
            <dl className="grid md:grid-cols-2 gap-3">
              {Object.entries(p.specifications).map(([k,v])=>(
                <div key={k} className="flex justify-between gap-4 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                  <dt className="text-zinc-500">{k}</dt><dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {tab==='features' && <ul className="list-disc pl-5 space-y-1 text-zinc-600 dark:text-zinc-300">{p.tags.map(t=> <li key={t}>{t} — engineered for superior real-world performance.</li>)}<li>ElectronicX 7-day return & 1-year warranty support.</li></ul>}
          {tab==='box' && <ul className="list-disc pl-5 space-y-1">{p.whatsInBox.map(x=> <li key={x}>{x}</li>)}</ul>}
          {tab==='reviews' && (
            <div className="space-y-4">
              <div className="flex items-center gap-3"><span className="text-3xl font-black">{p.rating.toFixed(1)}</span><div><RatingStars rating={p.rating} reviewCount={p.reviewCount}/><p className="text-xs text-zinc-500">Based on {p.reviewCount.toLocaleString('en-IN')} reviews</p></div></div>
              {[
                {name:'Sneha K.', rating:5, title:'Absolutely love it', text:'Exceeded expectations. Build and performance are top notch.', date:'20 Aug 2026'},
                {name:'Vikram P.', rating:4, title:'Great value', text:'Very happy with the purchase. Delivery was quick and packaging was excellent.', date:'18 Aug 2026'},
              ].map(r=>(
                <div key={r.name} className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4">
                  <div className="flex items-center gap-2"><span className="w-7 h-7 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 grid place-items-center text-xs font-bold">{r.name.split(' ').map(s=>s[0]).join('')}</span><span className="font-semibold text-sm">{r.name}</span><span className="text-amber-500 text-xs">{"★".repeat(r.rating)}</span><span className="text-xs text-zinc-500 ml-auto">{r.date} • <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">Verified Purchase</span></span></div>
                  <p className="font-semibold mt-2">{r.title}</p><p className="text-zinc-600 dark:text-zinc-400">{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8">
        <h3 className="font-extrabold text-lg">Related Products</h3>
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {related.map(rp=> <ProductCard key={rp.id} product={rp}/>)}
        </div>
      </div>

      {/* sticky buy bar mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 p-3 flex gap-2 z-30">
        <button onClick={handleAddToCart} className="flex-1 h-11 rounded-full bg-sky-600 text-white font-semibold">Add to Cart</button>
        <button onClick={handleBuyNow} className="flex-1 h-11 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 grid place-items-center font-semibold">Buy Now</button>
      </div>
    </div>
  );
}


