import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, Grid3X3, List, X } from 'lucide-react';
import { products, categories, brands } from '../data/products';
import ProductCard from '../components/ProductCard';
import SafeImage from '../components/ui/SafeImage';

const sortFns = {
  featured: ()=>0,
  'price-asc': (a,b)=> a.price-b.price,
  'price-desc': (a,b)=> b.price-a.price,
  rating: (a,b)=> b.rating-a.rating,
  newest: (a,b)=> (b.newArrival?1:0)-(a.newArrival?1:0),
  best: (a,b)=> (b.bestseller?1:0)-(a.bestseller?1:0),
};

export default function Shop(){
  const [params]=useSearchParams();
  const initialCat = params.get('category')||'';
  const [selectedCats,setSelectedCats]=useState(initialCat? [initialCat]:[]);
  const [selectedBrands,setSelectedBrands]=useState([]);
  const [price,setPrice]=useState([0,300000]);
  const [rating,setRating]=useState(0);
  const [inStockOnly,setInStockOnly]=useState(false);
  const [discountOnly,setDiscountOnly]=useState(false);
  const [sort,setSort]=useState('featured');
  const [view,setView]=useState('grid');
  const [quick,setQuick]=useState(null);
  const [drawer,setDrawer]=useState(false);
  const [priceInput,setPriceInput]=useState(price);

  const filtered = useMemo(()=>{
    let arr=[...products];
    if(selectedCats.length) arr=arr.filter(p=> selectedCats.includes(p.category));
    if(selectedBrands.length) arr=arr.filter(p=> selectedBrands.includes(p.brand));
    arr=arr.filter(p=> p.price>=price[0] && p.price<=price[1]);
    if(rating) arr=arr.filter(p=> p.rating>=rating);
    if(inStockOnly) arr=arr.filter(p=> p.stock>0);
    if(discountOnly) arr=arr.filter(p=> p.discountPercentage>0);
    if(sort!=='featured') arr.sort(sortFns[sort]);
    return arr;
  },[selectedCats,selectedBrands,price,rating,inStockOnly,discountOnly,sort]);

  const toggle=(arr,setArr,val)=> setArr(arr.includes(val)? arr.filter(x=>x!==val):[...arr,val]);

  const SidebarContent=()=>(
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-sm mb-3">Categories</h4>
        <div className="space-y-2">
          {categories.map(c=>(
            <label key={c.id} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={selectedCats.includes(c.id)} onChange={()=> toggle(selectedCats,setSelectedCats,c.id)} className="rounded"/>
              {c.name}
            </label>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-semibold text-sm mb-3">Brand</h4>
        <div className="space-y-2 max-h-40 overflow-auto pr-2">
          {brands.map(b=>(
            <label key={b.id} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={selectedBrands.includes(b.id)} onChange={()=> toggle(selectedBrands,setSelectedBrands,b.name)} className="rounded"/>
              {b.name}
            </label>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-semibold text-sm mb-3">Price range</h4>
        <div className="flex items-center gap-2">
          <input type="number" value={priceInput[0]} onChange={e=> setPriceInput([Number(e.target.value)||0, priceInput[1]])} className="w-full h-9 px-2 rounded-lg border bg-white dark:bg-zinc-900 text-sm"/>
          <span>—</span>
          <input type="number" value={priceInput[1]} onChange={e=> setPriceInput([priceInput[0], Number(e.target.value)||0])} className="w-full h-9 px-2 rounded-lg border bg-white dark:bg-zinc-900 text-sm"/>
        </div>
        <button onClick={()=> setPrice(priceInput)} className="mt-2 w-full h-8 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold">Apply</button>
        <input type="range" min={0} max={300000} step={5000} value={price[1]} onChange={e=> setPrice([price[0], Number(e.target.value)])} className="w-full mt-3"/>
        <p className="text-xs text-zinc-500">Up to ₹{price[1].toLocaleString('en-IN')}</p>
      </div>
      <div>
        <h4 className="font-semibold text-sm mb-3">Rating</h4>
        {[4,3,0].map(r=>(
          <label key={r} className="flex items-center gap-2 text-sm mb-1">
            <input type="radio" name="rating" checked={rating===r} onChange={()=> setRating(r)}/>
            {r===0?'Any':`${r}★ & above`}
          </label>
        ))}
      </div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={inStockOnly} onChange={e=> setInStockOnly(e.target.checked)}/> In stock only</label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={discountOnly} onChange={e=> setDiscountOnly(e.target.checked)}/> Discounted only</label>
      <button onClick={()=> {setSelectedCats([]); setSelectedBrands([]); setPrice([0,300000]); setPriceInput([0,300000]); setRating(0); setInStockOnly(false); setDiscountOnly(false);}} className="w-full h-9 rounded-full border text-sm font-semibold">Clear Filters</button>
    </div>
  );

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-6">
      <div className="flex items-center gap-2 text-sm text-zinc-500"><Link to="/" className="hover:underline">Home</Link> / <span className="text-zinc-900 dark:text-white font-semibold">Shop</span></div>
      <div className="mt-4 flex flex-col lg:flex-row gap-6">
        <aside className="hidden lg:block w-[280px] shrink-0 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 h-fit sticky top-[132px]"><SidebarContent/></aside>

        <div className="flex-1">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3 flex flex-wrap items-center gap-3 justify-between">
            <p className="text-sm text-zinc-600 dark:text-zinc-300">{filtered.length} products found</p>
            <div className="flex items-center gap-2">
              <button onClick={()=> setDrawer(true)} className="lg:hidden inline-flex items-center gap-2 h-9 px-4 rounded-full border text-sm font-semibold"><SlidersHorizontal size={14}/> Filters</button>
              <select value={sort} onChange={e=> setSort(e.target.value)} className="h-9 px-3 rounded-full border bg-white dark:bg-zinc-900 text-sm">
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Rating</option>
                <option value="newest">Newest</option>
                <option value="best">Best Selling</option>
              </select>
              <div className="hidden sm:flex items-center rounded-full border overflow-hidden">
                <button onClick={()=> setView('grid')} className={`w-9 h-9 grid place-items-center ${view==='grid'?'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900':''}`}><Grid3X3 size={14}/></button>
                <button onClick={()=> setView('list')} className={`w-9 h-9 grid place-items-center ${view==='list'?'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900':''}`}><List size={14}/></button>
              </div>
            </div>
          </div>

          {filtered.length===0 ? (
            <div className="mt-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-10 text-center">
              <p className="font-semibold">No products found</p>
              <p className="text-sm text-zinc-500 mt-1">Try adjusting your search or filters.</p>
              <button onClick={()=> {setSelectedCats([]); setSelectedBrands([]); setPrice([0,300000]); setRating(0)}} className="mt-4 h-10 px-6 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold">Clear Filters</button>
            </div>
          ):(
            <div className={`mt-4 ${view==='grid'?'grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-4':'grid grid-cols-1 gap-3'}`}>
              {filtered.map(p=> view==='grid' ? <ProductCard key={p.id} product={p} onQuickView={setQuick}/> : (
                <div key={p.id} className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3 flex gap-4">
                  <Link to={`/product/${p.id}`} className="w-28 h-28 shrink-0 rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-800"><SafeImage src={p.images?.[0]} alt={p.name} product={p} className="w-full h-full object-cover" fallbackText={p.name} /></Link>
                  <div className="flex-1">
                    <p className="text-xs font-bold tracking-widest text-sky-600">{p.brand}</p>
                    <Link to={`/product/${p.id}`} className="font-semibold leading-tight hover:underline">{p.name}</Link>
                    <p className="text-sm text-zinc-500 line-clamp-2 mt-1">{p.description}</p>
                    <p className="font-bold mt-2">₹{p.price.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div onClick={()=> setDrawer(false)} className="absolute inset-0 bg-black/40"/>
          <div className="absolute left-0 top-0 bottom-0 w-[84%] max-w-[360px] bg-white dark:bg-zinc-900 overflow-auto p-5">
            <div className="flex items-center justify-between mb-4"><h3 className="font-bold">Filters</h3><button onClick={()=> setDrawer(false)} className="w-8 h-8 grid place-items-center rounded-full border"><X size={14}/></button></div>
            <SidebarContent/>
          </div>
        </div>
      )}

      {quick && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <div onClick={()=> setQuick(null)} className="absolute inset-0 bg-black/50"/>
          <div className="relative bg-white dark:bg-zinc-900 rounded-2xl max-w-[720px] w-full p-6 border">
            <button onClick={()=> setQuick(null)} className="absolute top-3 right-3 w-8 h-8 grid place-items-center rounded-full bg-zinc-900 text-white">✕</button>
            <h3 className="font-bold">{quick.name}</h3>
            <p className="text-sm text-zinc-500 mt-1">{quick.description}</p>
            <Link to={`/product/${quick.id}`} onClick={()=> setQuick(null)} className="mt-4 inline-flex h-10 px-6 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 items-center text-sm font-semibold">View Details</Link>
          </div>
        </div>
      )}
    </div>
  );
}


