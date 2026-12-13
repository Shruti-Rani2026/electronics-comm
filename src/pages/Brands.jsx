import { Link } from 'react-router-dom';
import { brands } from '../data/products';
export default function Brands(){
  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-6">
      <h1 className="text-2xl font-extrabold">Brands</h1>
      <p className="text-sm text-zinc-500 mt-1">Shop by your favourite electronics brands. All products are 100% genuine.</p>
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {brands.map(b=>(
          <Link key={b.id} to={`/search?q=${encodeURIComponent(b.name)}`} className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 text-center hover:shadow-md transition group">
            <div className="w-14 h-14 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 grid place-items-center font-black text-lg mx-auto group-hover:scale-105 transition">{b.logo}</div>
            <p className="mt-3 font-bold">{b.name}</p>
            <p className="text-xs text-zinc-500">Explore →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}


