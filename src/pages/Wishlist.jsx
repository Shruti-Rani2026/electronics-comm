import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
export default function Wishlist(){
  const { wishlist } = useStore();
  const items = products.filter(p=> wishlist.includes(p.id));
  if(items.length===0){
    return <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-10"><div className="bg-white dark:bg-zinc-900 rounded-2xl border p-10 text-center"><p className="text-2xl">♡</p><h2 className="mt-2 font-extrabold text-xl">Save products you love.</h2><p className="text-sm text-zinc-500">Your wishlist is empty. Explore and tap the heart to save items.</p><Link to="/shop" className="mt-6 inline-flex h-11 px-7 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold items-center">Start Shopping</Link></div></div>
  }
  return <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-6"><h1 className="text-2xl font-extrabold">Wishlist <span className="text-sm font-medium text-zinc-500">({items.length})</span></h1><div className="mt-6 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">{items.map(p=> <ProductCard key={p.id} product={p}/>)}</div></div>
}


