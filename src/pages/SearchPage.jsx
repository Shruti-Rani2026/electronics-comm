import { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { searchProducts } from '../data/products';
import ProductCard from '../components/ProductCard';
export default function SearchPage(){
  const [params]=useSearchParams();
  const q=params.get('q')||'';
  const results=useMemo(()=> searchProducts(q),[q]);
  const categories=[...new Set(results.map(r=> r.category))];
  const brands=[...new Set(results.map(r=> r.brand))];
  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-6">
      <h1 className="text-xl font-bold">Search results for "{q}"</h1>
      <p className="text-sm text-zinc-500 mt-1">{results.length} products found</p>
      {results.length>0 && (
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          {categories.map(c=> <Link key={c} to={`/category/${c}`} className="px-3 py-1 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold capitalize">{c}</Link>)}
          {brands.map(b=> <span key={b} className="px-3 py-1 rounded-full border bg-white dark:bg-zinc-900">{b}</span>)}
        </div>
      )}
      {results.length===0 ? (
        <div className="mt-8 bg-white dark:bg-zinc-900 rounded-2xl border p-10 text-center">
          <p className="font-semibold">We couldn't find what you're looking for.</p>
          <p className="text-sm text-zinc-500 mt-1">Try adjusting your search or filters.</p>
          <Link to="/shop" className="mt-4 inline-flex h-10 px-6 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 items-center text-sm font-semibold">Clear Filters</Link>
        </div>
      ):(
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {results.map(p=> <ProductCard key={p.id} product={p}/>)}
        </div>
      )}
    </div>
  );
}


