import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck, RotateCcw, Headset, BadgeCheck, Timer, Sparkles, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import SafeImage from '../components/ui/SafeImage';
import { products, categories, testimonials, brands } from '../data/products';
import { useState } from 'react';
import useCountdown from '../hooks/useCountdown';

function Hero(){
  return (
    <section className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 pt-6">
      <div className="rounded-[28px] overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-800 dark:from-zinc-900 dark:to-black border border-zinc-800 relative">
        <div className="grid md:grid-cols-2 gap-6 p-6 md:p-10 items-center">
          <div className="text-white">
            <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] font-semibold px-3 py-1 rounded-full bg-white/10 border border-white/15"><Sparkles size={12}/> NEW SEASON • PREMIUM TECH</span>
            <h1 className="mt-4 text-[34px] md:text-[48px] font-black leading-[0.95] tracking-tight">Power Your<br/><span className="text-sky-400">World.</span></h1>
            <p className="mt-4 text-zinc-300 text-[15px] leading-relaxed max-w-[520px]">Discover the latest technology, smarter devices, and premium electronics — all in one place. Genuine products, secure payments, fast delivery.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/shop" className="h-11 px-7 rounded-full bg-white text-zinc-900 font-semibold inline-flex items-center gap-2 hover:bg-zinc-100">Shop Now <ArrowRight size={16}/></Link>
              <Link to="/deals" className="h-11 px-7 rounded-full bg-white/10 border border-white/20 text-white font-semibold inline-flex items-center gap-2 hover:bg-white/15">Explore Deals</Link>
            </div>
            <div className="mt-6 flex items-center gap-6 text-xs text-zinc-400">
              <span className="flex items-center gap-1.5"><BadgeCheck size={14} className="text-emerald-400"/> Genuine Products</span>
              <span className="flex items-center gap-1.5"><Truck size={14}/> Free Delivery ₹5k+</span>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-[20px] overflow-hidden bg-white p-2 shadow-2xl">
              <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&h=650&fit=crop" alt="Premium electronics - MacBook and devices" className="w-full h-[300px] md:h-[360px] object-cover rounded-[14px]"/>
            </div>
            <div className="absolute -bottom-4 -left-4 hidden md:flex items-center gap-3 bg-white dark:bg-zinc-900 rounded-2xl p-3 shadow-xl border border-zinc-200 dark:border-zinc-800">
              <SafeImage src={products.find(p=>p.id===12)?.images?.[0]} alt="Sony WH-1000XM6" product={products.find(p=>p.id===12)} className="w-12 h-12 rounded-xl object-cover border" fallbackText="Sony" />
              <div><p className="text-xs font-semibold">Sony WH-1000XM6</p><p className="text-xs text-emerald-600 font-bold">₹34,990 • 12% OFF</p></div>
            </div>
            <div className="absolute -top-3 -right-3 hidden md:block bg-sky-600 text-white text-xs font-bold px-3 py-2 rounded-full shadow-lg">Up to 40% OFF</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategorySection(){
  return (
    <section className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 mt-10">
      <div className="flex items-end justify-between">
        <h2 className="text-[22px] font-extrabold tracking-tight">Shop by Category</h2>
        <Link to="/shop" className="text-sm font-semibold text-sky-600 hover:underline inline-flex items-center gap-1">View all <ChevronRight size={14}/></Link>
      </div>
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-3">
        {categories.map(c=>(
          <Link key={c.id} to={`/category/${c.id}`} className="group bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3 flex flex-col items-center gap-3 hover:shadow-lg hover:-translate-y-0.5 transition">
            <div className="w-full aspect-square rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-800">
              <SafeImage src={c.image} alt={c.name} category={c} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" fallbackText={c.name} />
            </div>
            <p className="text-sm font-semibold text-center leading-tight">{c.name}</p>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500">{c.count}+ products</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function FlashDeals({onQuick}){
  const deals = products.filter(p=> p.discountPercentage>=15).slice(0,4);
  const target = Date.now()+ 1000*60*60*7 + 1000*60*23;
  const {h,m,s}=useCountdown(target);
  return (
    <section className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 mt-10">
      <div className="rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 p-[1px]">
        <div className="rounded-[15px] bg-white dark:bg-zinc-900 p-4 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[18px] font-extrabold flex items-center gap-2"><Timer size={18} className="text-red-500"/> Flash Deals <span className="text-xs font-semibold px-2 py-1 rounded-full bg-red-50 text-red-600 border border-red-200">Limited time</span></h2>
            <div className="flex items-center gap-2 text-sm font-mono">
              <span className="px-2 py-1 rounded bg-zinc-900 text-white">{h}</span>:
              <span className="px-2 py-1 rounded bg-zinc-900 text-white">{m}</span>:
              <span className="px-2 py-1 rounded bg-zinc-900 text-white">{s}</span>
              <Link to="/deals" className="ml-3 text-sm font-semibold text-sky-600 hover:underline">View all deals →</Link>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-4">
            {deals.map(p=> <ProductCard key={p.id} product={p} onQuickView={onQuick}/>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductRow({title, items, onQuick}){
  return (
    <section className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 mt-10">
      <div className="flex items-end justify-between"><h2 className="text-[20px] font-extrabold tracking-tight">{title}</h2><Link to="/shop" className="text-sm font-semibold text-sky-600 hover:underline">View all</Link></div>
      <div className="mt-5 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {items.map(p=> <ProductCard key={p.id} product={p} onQuickView={onQuick}/>)}
      </div>
    </section>
  );
}

function BrandsStrip(){
  return (
    <section className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 mt-10">
      <h2 className="text-[20px] font-extrabold">Top Brands</h2>
      <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-3">
        {brands.map(b=>(
          <Link key={b.id} to={`/search?q=${encodeURIComponent(b.name)}`} className="h-20 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 grid place-items-center hover:shadow-md transition">
            <span className="w-10 h-10 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 grid place-items-center font-black">{b.logo}</span>
            <span className="text-xs font-semibold mt-1">{b.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Benefits(){
  const items=[
    {icon:BadgeCheck, title:'Genuine Products', desc:'100% authentic, sealed packaging'},
    {icon:ShieldCheck, title:'Secure Payments', desc:'UPI, cards, net banking & COD'},
    {icon:Truck, title:'Fast Delivery', desc:'Across India, free over ₹5,000'},
    {icon:RotateCcw, title:'Easy Returns', desc:'7-day hassle-free returns'},
    {icon:Headset, title:'Dedicated Support', desc:'1800-123-4567 • 9am–9pm'},
  ];
  return (
    <section className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 mt-10">
      <h2 className="text-[20px] font-extrabold">Why Shop With ElectronicX?</h2>
      <div className="mt-4 grid md:grid-cols-5 gap-3">
        {items.map(({icon:Icon,title,desc})=>(
          <div key={title} className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5">
            <span className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950 text-sky-600 grid place-items-center"><Icon size={18}/></span>
            <p className="mt-3 font-semibold text-sm">{title}</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PromoBanner(){
  return (
    <section className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 mt-10">
      <div className="rounded-[24px] overflow-hidden bg-zinc-900 text-white grid md:grid-cols-2 gap-0">
        <div className="p-8 md:p-10">
          <p className="text-sky-400 text-xs font-bold tracking-widest">LIMITED OFFER</p>
          <h3 className="mt-2 text-[28px] font-black leading-tight">Upgrade to the<br/>next generation.</h3>
          <p className="mt-3 text-zinc-300 text-sm">Exchange your old device and get up to ₹15,000 off on new smartphones & laptops.</p>
          <Link to="/deals" className="mt-6 inline-flex h-11 px-7 rounded-full bg-white text-zinc-900 font-semibold items-center gap-2">Claim Offer <ArrowRight size={16}/></Link>
        </div>
        <div className="relative min-h-[260px] bg-white">
          <SafeImage src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900&h=600&fit=crop" alt="Next generation devices - laptops and phones" className="absolute inset-0 w-full h-full object-cover" fallbackText="Promo" />
        </div>
      </div>
    </section>
  );
}

function Testimonials(){
  return (
    <section className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 mt-10">
      <h2 className="text-[20px] font-extrabold">What our customers say</h2>
      <div className="mt-4 grid md:grid-cols-3 gap-4">
        {testimonials.map(t=>(
          <div key={t.name} className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 grid place-items-center text-xs font-bold">{t.avatar}</span>
              <div><p className="text-sm font-semibold">{t.name}</p><p className="text-xs text-zinc-500">{t.date} {t.verified && <span className="ml-1 px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold">Verified Purchase</span>}</p></div>
              <span className="ml-auto text-amber-500 text-sm">{"★".repeat(t.rating)}</span>
            </div>
            <p className="mt-3 font-semibold text-sm">{t.title}</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{t.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home(){
  const [quick,setQuick]=useState(null);
  const trending = products.filter(p=> p.featured).slice(0,4);
  const best = products.filter(p=> p.bestseller).slice(0,8);
  const arrivals = products.filter(p=> p.newArrival).slice(0,4);
  return (
    <div className="pb-10">
      <Hero/>
      <CategorySection/>
      <FlashDeals onQuick={setQuick}/>
      <ProductRow title="Trending Now" items={trending} onQuick={setQuick}/>
      <PromoBanner/>
      <ProductRow title="Best Sellers" items={best} onQuick={setQuick}/>
      <ProductRow title="New Arrivals" items={arrivals} onQuick={setQuick}/>
      <BrandsStrip/>
      <Benefits/>
      <Testimonials/>
      {quick && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <div onClick={()=> setQuick(null)} className="absolute inset-0 bg-black/50 backdrop-blur-sm"/>
          <div className="relative bg-white dark:bg-zinc-900 rounded-2xl max-w-[720px] w-full overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-2xl">
            <button onClick={()=> setQuick(null)} className="absolute top-3 right-3 w-8 h-8 grid place-items-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 z-10">✕</button>
            <div className="grid md:grid-cols-2 gap-0">
              <div className="bg-zinc-50 dark:bg-zinc-800 p-6 grid place-items-center"><SafeImage src={quick.images?.[0]} alt={quick.name} product={quick} className="w-full h-[260px] object-contain" fallbackText={quick.name} /></div>
              <div className="p-6">
                <p className="text-xs font-bold tracking-widest text-sky-600">{quick.brand}</p>
                <h3 className="text-lg font-bold leading-tight mt-1">{quick.name}</h3>
                <p className="text-sm text-zinc-500 mt-2 line-clamp-3">{quick.description}</p>
                <div className="mt-4 flex items-baseline gap-2"><span className="text-xl font-extrabold">₹{quick.price.toLocaleString('en-IN')}</span><span className="text-sm line-through text-zinc-400">₹{quick.originalPrice.toLocaleString('en-IN')}</span><span className="text-xs font-bold px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">{quick.discountPercentage}% OFF</span></div>
                <div className="mt-6 flex gap-2">
                  <Link to={`/product/${quick.id}`} onClick={()=> setQuick(null)} className="flex-1 h-10 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 grid place-items-center text-sm font-semibold">View Details</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


