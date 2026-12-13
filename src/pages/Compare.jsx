import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { products } from '../data/products';
import SafeImage from '../components/ui/SafeImage';
import { fmtPrice } from '../utils/format';
import { X } from 'lucide-react';
export default function Compare(){
  const { compare, toggleCompare } = useStore();
  const items = products.filter(p=> compare.includes(p.id));
  if(items.length===0){
    return <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-10"><div className="bg-white dark:bg-zinc-900 rounded-2xl border p-10 text-center"><h2 className="font-extrabold text-xl">Compare products</h2><p className="text-sm text-zinc-500 mt-1">Add products to compare their specifications side-by-side.</p><Link to="/shop" className="mt-6 inline-flex h-11 px-7 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold items-center">Browse Products</Link></div></div>
  }
  const categories = [...new Set(items.map(i=> i.category))];
  const sameCategory = categories.length===1;
  const specKeys = sameCategory ? [...new Set(items.flatMap(i=> Object.keys(i.specifications)))] : [];
  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-6">
      <h1 className="text-2xl font-extrabold">Compare <span className="text-sm font-medium text-zinc-500">({items.length}/4)</span></h1>
      {!sameCategory && <p className="mt-2 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">You are comparing products from different categories. Some specifications may not be directly comparable.</p>}
      <div className="mt-6 overflow-auto">
        <div className="min-w-[720px] grid" style={{gridTemplateColumns:`180px repeat(${items.length},1fr)`}}>
          <div className="bg-zinc-50 dark:bg-zinc-800 p-3 font-semibold text-sm border rounded-tl-2xl">Product</div>
          {items.map(p=>(
            <div key={p.id} className="bg-white dark:bg-zinc-900 border p-3 text-center relative">
              <button onClick={()=> toggleCompare(p.id)} className="absolute top-2 right-2 w-6 h-6 grid place-items-center rounded-full bg-zinc-900 text-white"><X size={12}/></button>
              <SafeImage src={p.images?.[0]} alt={p.name} product={p} className="w-full h-28 object-contain" fallbackText={p.name} />
              <Link to={`/product/${p.id}`} className="text-sm font-semibold leading-tight hover:underline block mt-2">{p.name}</Link>
              <p className="text-xs text-zinc-500">{p.brand}</p>
              <p className="font-bold mt-1">{fmtPrice(p.price)}</p>
            </div>
          ))}
          <div className="bg-zinc-50 dark:bg-zinc-800 p-3 text-sm border">Rating</div>
          {items.map(p=> <div key={p.id} className="bg-white dark:bg-zinc-900 border p-3 text-sm text-center">{p.rating} ★ ({p.reviewCount})</div>)}
          {sameCategory && specKeys.map(k=>(
            <>
              <div key={`label-${k}`} className="bg-zinc-50 dark:bg-zinc-800 p-3 text-sm border font-medium">{k}</div>
              {items.map(p=> <div key={`${p.id}-${k}`} className="bg-white dark:bg-zinc-900 border p-3 text-sm text-center">{p.specifications[k]||'—'}</div>)}
            </>
          ))}
          {!sameCategory && <>
            <div className="bg-zinc-50 dark:bg-zinc-800 p-3 text-sm border">Category</div>
            {items.map(p=> <div key={p.id} className="bg-white dark:bg-zinc-900 border p-3 text-sm text-center capitalize">{p.category}</div>)}
          </>}
        </div>
      </div>
    </div>
  );
}


