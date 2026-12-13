import { useParams, Link } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import SafeImage from '../components/ui/SafeImage';
export default function CategoryPage(){
  const { category } = useParams();
  const cat=categories.find(c=> c.id===category);
  const items=products.filter(p=> p.category===category);
  if(!cat) return <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-10"><p>Category not found.</p><Link to="/shop" className="text-sky-600 hover:underline">Back to shop</Link></div>
  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-6">
      <div className="rounded-2xl overflow-hidden bg-zinc-900 text-white p-6 flex items-center gap-4">
        <SafeImage src={cat.image} alt={cat.name} category={cat} className="w-16 h-16 rounded-xl object-cover hidden sm:block border border-white/10" fallbackText={cat.name} />
        <div><h1 className="text-xl font-extrabold">{cat.name}</h1><p className="text-sm text-zinc-300">{items.length} products</p></div>
        <Link to="/shop" className="ml-auto h-9 px-4 rounded-full bg-white text-zinc-900 text-sm font-semibold grid place-items-center">Shop All</Link>
      </div>
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {items.map(p=> <ProductCard key={p.id} product={p}/>)}
      </div>
      {items.length===0 && <p className="text-sm text-zinc-500 mt-6">No products in this category yet.</p>}
    </div>
  );
}


