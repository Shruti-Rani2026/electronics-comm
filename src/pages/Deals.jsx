import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import useCountdown from '../hooks/useCountdown';

function CountdownBadge(){
  const {h,m,s}=useCountdown(Date.now()+ 1000*60*60*9 + 1000*60*15);
  return <span className="inline-flex items-center gap-1 text-xs font-mono font-bold bg-zinc-900 text-white px-2 py-1 rounded-full">{h}:{m}:{s} left</span>
}

export default function Deals(){
  const flash = products.filter(p=> p.discountPercentage>=15).slice(0,8);
  const today = products.filter(p=> p.discountPercentage>=10 && p.discountPercentage<15).slice(0,4);
  const clearance = products.filter(p=> p.discountPercentage>=20).slice(0,4);
  const Section=({title,items})=>(
    <section className="mt-8">
      <div className="flex items-center justify-between"><h2 className="text-lg font-extrabold">{title}</h2><CountdownBadge/></div>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">{items.map(p=> <ProductCard key={p.id} product={p}/>)}</div>
    </section>
  );
  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-6">
      <div className="rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 p-6 text-white">
        <h1 className="text-2xl font-black">Deals & Offers</h1>
        <p className="text-sm opacity-90 mt-1">Limited-time discounts on premium electronics. While stocks last.</p>
      </div>
      <Section title="Flash Deals" items={flash}/>
      <Section title="Today's Offers" items={today}/>
      <Section title="Clearance" items={clearance}/>
      <div className="mt-8 bg-white dark:bg-zinc-900 rounded-2xl border p-6">
        <h3 className="font-bold">Bundle Offers</h3>
        <p className="text-sm text-zinc-500 mt-1">Buy a laptop + get 20% off on accessories. Add bundle in cart to auto-apply.</p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border">Laptop + Mouse • Save 20%</span>
          <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border">Phone + Earbuds • Save 15%</span>
          <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border">Camera + SD Card • Save 10%</span>
        </div>
      </div>
    </div>
  );
}


