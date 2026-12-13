import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, Bookmark, ArrowRight, Lock } from 'lucide-react';
import { useStore } from '../store/useStore';
import { products } from '../data/products';
import SafeImage from '../components/ui/SafeImage';
import { fmtPrice } from '../utils/format';
import { authService } from '../services/authService';

export default function Cart(){
  const navigate = useNavigate();
  const { cart, updateQty, removeFromCart, pushToast } = useStore();
  const isAuthed = !!authService.getCurrentUser();
  const handleCheckout = (e)=>{
    e.preventDefault();
    if(!isAuthed){
      pushToast('Please login to place order. Register first if you are new.','info');
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }
    navigate('/checkout');
  };
  const items = cart.map(c=>{
    const p=products.find(x=> x.id===c.id);
    return p? {...p, qty:c.qty, color:c.color}:null;
  }).filter(Boolean);
  const subtotal = items.reduce((s,i)=> s + i.price * i.qty, 0);
  const original = items.reduce((s,i)=> s + i.originalPrice * i.qty, 0);
  const discount = original - subtotal;
  const delivery = subtotal>5000 || subtotal===0 ? 0 : 99;
  const total = subtotal + delivery;
  const freeThreshold=5000;
  const need = Math.max(0, freeThreshold - subtotal);

  if(items.length===0){
    return (
      <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-10">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-10 text-center">
          <p className="text-2xl">🛒</p>
          <h2 className="mt-2 font-extrabold text-xl">Your cart is waiting for something awesome.</h2>
          <p className="text-sm text-zinc-500 mt-1">Browse our best sellers and add your favorites.</p>
          <Link to="/shop" className="mt-6 inline-flex h-11 px-7 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold items-center">Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-6">
      <h1 className="text-2xl font-extrabold">Cart <span className="text-sm font-medium text-zinc-500">({items.length} items)</span></h1>

      <div className="mt-6 grid lg:grid-cols-[1fr_380px] gap-6">
        <div className="space-y-3">
          {need>0 && (
            <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-3 text-sm">
              Add {fmtPrice(need)} more to unlock <span className="font-bold">FREE delivery</span>.
              <div className="mt-2 h-2 rounded-full bg-amber-100 dark:bg-amber-900 overflow-hidden"><div className="h-full bg-amber-500" style={{width:`${Math.min(100, (subtotal/freeThreshold)*100)}%`}}/></div>
            </div>
          )}
          {items.map(i=>(
            <div key={`${i.id}-${i.color}`} className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex gap-4">
              <Link to={`/product/${i.id}`} className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-800"><SafeImage src={i.images?.[0]} alt={i.name} product={i} className="w-full h-full object-cover" fallbackText={i.name} /></Link>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold tracking-widest text-sky-600">{i.brand}</p>
                <Link to={`/product/${i.id}`} className="font-semibold leading-tight line-clamp-2 hover:underline">{i.name}</Link>
                <p className="text-xs text-zinc-500">Color: {i.color} • {i.stock>0?'In stock':'Out of stock'}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="font-bold">{fmtPrice(i.price)}</span>
                  {i.originalPrice>i.price && <span className="text-xs line-through text-zinc-400">{fmtPrice(i.originalPrice)}</span>}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex items-center rounded-full border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                    <button onClick={()=> updateQty(i.id,i.color,i.qty-1)} className="w-8 h-8 grid place-items-center hover:bg-zinc-50 dark:hover:bg-zinc-800"><Minus size={12}/></button>
                    <span className="w-8 text-center text-sm font-semibold">{i.qty}</span>
                    <button onClick={()=> updateQty(i.id,i.color,i.qty+1)} className="w-8 h-8 grid place-items-center hover:bg-zinc-50 dark:hover:bg-zinc-800"><Plus size={12}/></button>
                  </div>
                  <button onClick={()=> removeFromCart(i.id,i.color)} className="h-8 px-3 rounded-full border text-xs font-semibold inline-flex items-center gap-1 hover:bg-zinc-50"><Trash2 size={12}/> Remove</button>
                  <button onClick={()=> pushToast('Saved for later','info')} className="hidden sm:inline-flex h-8 px-3 rounded-full border text-xs font-semibold items-center gap-1"><Bookmark size={12}/> Save for later</button>
                </div>
              </div>
              <div className="hidden sm:block text-right">
                <p className="font-bold">{fmtPrice(i.price * i.qty)}</p>
                <p className="text-xs text-zinc-500">Qty {i.qty}</p>
              </div>
            </div>
          ))}
          <Link to="/shop" className="inline-flex text-sm font-semibold text-sky-600 hover:underline">← Continue Shopping</Link>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 h-fit sticky top-[132px]">
          <h3 className="font-bold">Order Summary</h3>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-zinc-500">Subtotal</span><span className="font-medium">{fmtPrice(subtotal)}</span></div>
            {discount>0 && <div className="flex justify-between text-emerald-600"><span>Discount</span><span>-{fmtPrice(discount)}</span></div>}
            <div className="flex justify-between"><span className="text-zinc-500">Delivery</span><span className="font-medium">{delivery===0?'FREE':fmtPrice(delivery)}</span></div>
            <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-2"/>
            <div className="flex justify-between text-[16px] font-extrabold"><span>Total</span><span>{fmtPrice(total)}</span></div>
            <p className="text-xs text-zinc-500">Inclusive of all taxes. EMI available.</p>
          </div>
          {!isAuthed && <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">Please <Link to="/login" state={{from:'/checkout'}} className="underline font-semibold">Login</Link> or <Link to="/register" className="underline font-semibold">Sign Up</Link> to order. Without registration you cannot login, and without login you cannot checkout.</p>}
          <button onClick={handleCheckout} className="mt-5 h-11 rounded-full bg-sky-600 hover:bg-sky-700 text-white font-semibold w-full inline-flex items-center justify-center gap-2">
            {isAuthed ? <>Proceed to Checkout <ArrowRight size={16}/></> : <><Lock size={16}/> Login to Checkout</>}
          </button>
          <p className="mt-3 text-xs text-center text-zinc-500 flex items-center justify-center gap-1">🔒 Secure checkout • 7-day returns</p>
        </div>
      </div>
    </div>
  );
}


