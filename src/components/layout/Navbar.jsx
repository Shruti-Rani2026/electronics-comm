import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, Menu, X, Sun, Moon, Zap, ChevronDown, LogIn, UserPlus, LogOut } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { categories, products } from '../../data/products';
import { authService } from '../../services/authService';
import SafeImage from '../ui/SafeImage';

const catNav = ['All Categories','Smartphones','Laptops','Tablets','Audio','Gaming','Cameras','Smart TVs','Wearables','Accessories','Deals'];

export default function Navbar(){
  const navigate=useNavigate();
  const location=useLocation();
  const { cartCount, wishlist, toggleTheme, theme, pushToast } = useStore();
  const [q,setQ]=useState('');
  const [focused,setFocused]=useState(false);
  const [mobileOpen,setMobileOpen]=useState(false);
  const [catOpen,setCatOpen]=useState(false);
  const [user,setUser]=useState(()=> authService.getCurrentUser());
  // keep auth reactive across login/logout without reload
  useEffect(()=>{
    const sync=()=> setUser(authService.getCurrentUser());
    sync();
    window.addEventListener('storage', sync);
    window.addEventListener('focus', sync);
    const iv=setInterval(sync, 600);
    return ()=>{ window.removeEventListener('storage', sync); window.removeEventListener('focus', sync); clearInterval(iv); };
  },[location.pathname]);
  const count = cartCount();
  const wishCount = wishlist.length;
  const handleLogout=()=>{
    authService.logout();
    setUser(null);
    pushToast('Logged out','info');
    navigate('/');
  };
  const filtered = q ? products.filter(p=> p.name.toLowerCase().includes(q.toLowerCase()) || p.brand.toLowerCase().includes(q.toLowerCase())).slice(0,6):[];
  const recentKey='ex_recent';
  const [recent,setRecent]=useState(()=> {try{return JSON.parse(localStorage.getItem(recentKey)||'[]')}catch{return []}});
  const pushRecent=(term)=>{ if(!term) return; const next=[term,...recent.filter(x=>x!==term)].slice(0,5); setRecent(next); localStorage.setItem(recentKey, JSON.stringify(next)); };

  const onSearch=(e)=>{
    e.preventDefault();
    if(!q.trim()) return;
    pushRecent(q.trim());
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
    setFocused(false);
  };

  useEffect(()=>{ if(theme==='dark') document.documentElement.classList.add('dark'); else document.documentElement.classList.remove('dark'); },[theme]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-zinc-950/95 backdrop-blur border-b border-zinc-200 dark:border-zinc-800">
      {/* top announcement */}
      <div className="hidden md:block bg-zinc-950 dark:bg-black text-white text-[12px]">
        <div className="max-w-[1440px] mx-auto px-4 xl:px-6 h-8 flex items-center justify-between w-full">
          <p className="flex items-center gap-4"><span>Free delivery on orders over ₹5,000</span><span className="opacity-30">|</span><span className="opacity-80">Easy 7-day returns</span></p>
          <p className="flex items-center gap-4"><span>Support: 1800-123-4567</span><span className="opacity-30">|</span><Link to="/about" className="hover:underline">About ElectronicX</Link>
          {!user && <><span className="opacity-30">|</span><Link to="/login" className="hover:underline font-semibold">Login</Link><Link to="/register" className="hover:underline font-semibold">Sign Up</Link></>}
          </p>
        </div>
      </div>

      {/* main bar */}
      <div className="max-w-[1440px] mx-auto px-4 xl:px-6 w-full">
        <div className="h-[64px] flex items-center gap-3 md:gap-6">
          {/* mobile hamburger */}
          <button onClick={()=> setMobileOpen(!mobileOpen)} className="md:hidden p-2 -ml-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800">{mobileOpen? <X size={20}/>:<Menu size={20}/>}</button>

          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 grid place-items-center"><Zap size={16} className="fill-current"/></span>
            <span className="font-extrabold tracking-tight text-[19px]">Electronic<span className="text-sky-600">X</span></span>
            <span className="hidden md:inline text-[10px] tracking-[0.18em] font-semibold text-zinc-500 ml-1">POWER YOUR WORLD</span>
          </Link>

          {/* search */}
          <form onSubmit={onSearch} className="flex-1 max-w-[640px] relative hidden md:block">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"/>
              <input value={q} onChange={e=> setQ(e.target.value)} onFocus={()=> setFocused(true)} onBlur={()=> setTimeout(()=> setFocused(false),180)} placeholder="Search products, brands and more..." className="w-full h-10 pl-9 pr-24 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm" />
              <div className="absolute right-1 top-1 bottom-1 flex items-center gap-1">
                {q && <button type="button" onClick={()=> setQ('')} className="w-7 h-7 grid place-items-center rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800"><X size={14}/></button>}
                <button type="submit" className="h-full px-5 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold">Search</button>
              </div>
            </div>
            {focused && (q || recent.length>0) && (
              <div className="absolute top-[44px] left-0 right-0 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl p-2 z-20">
                {q && filtered.length>0 && <>
                  <p className="text-[11px] font-semibold tracking-widest text-zinc-400 px-3 py-1">SUGGESTIONS</p>
                  {filtered.map(p=>(
                    <button key={p.id} onMouseDown={()=> {pushRecent(p.name); navigate(`/product/${p.id}`); setQ('')}} className="w-full text-left px-3 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-xl flex items-center gap-3">
                      <SafeImage src={p.images?.[0]} alt={p.name} product={p} className="w-8 h-8 rounded-lg object-cover border bg-zinc-50 shrink-0" fallbackText={p.name} />
                      <span className="text-sm flex-1">{p.name}</span><span className="text-xs text-zinc-500">{p.brand}</span>
                    </button>
                  ))}
                </>}
                {!q && recent.length>0 && <>
                  <p className="text-[11px] font-semibold tracking-widest text-zinc-400 px-3 py-1">RECENT SEARCHES</p>
                  {recent.map(r=>(
                    <button key={r} onMouseDown={()=> {setQ(r); navigate(`/search?q=${encodeURIComponent(r)}`)}} className="w-full text-left px-3 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-xl text-sm">{r}</button>
                  ))}
                  <button onMouseDown={()=> {setRecent([]); localStorage.removeItem(recentKey)}} className="text-xs text-zinc-500 px-3 py-1 hover:underline">Clear recent</button>
                </>}
                {q && filtered.length===0 && <p className="text-sm text-zinc-500 px-3 py-4">No results for "{q}"</p>}
              </div>
            )}
          </form>

          {/* actions */}
          <div className="flex items-center gap-1 md:gap-2 ml-auto">
            <button onClick={()=> useStore.getState().toggleTheme()} className="hidden md:grid w-9 h-9 place-items-center rounded-full border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800">
              {theme==='dark'? <Sun size={16}/>:<Moon size={16}/>}
            </button>
            <Link to="/wishlist" className="relative w-9 h-9 grid place-items-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800">
              <Heart size={18} className={wishCount?'fill-red-500 text-red-500':''}/>{wishCount>0 && <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 grid place-items-center rounded-full bg-red-500 text-white text-[11px] font-bold">{wishCount}</span>}
            </Link>
            <Link to="/cart" className="relative w-9 h-9 grid place-items-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800">
              <ShoppingCart size={18}/>{count>0 && <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 grid place-items-center rounded-full bg-sky-600 text-white text-[11px] font-bold">{count}</span>}
            </Link>
            {/* divider */}
            <span className="hidden lg:block w-px h-6 bg-zinc-200 dark:bg-zinc-800 mx-1"/>
            {/* Auth buttons - prominent */}
            {!user ? (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login" className="inline-flex items-center gap-1.5 h-9 px-5 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-sm font-semibold">
                  <LogIn size={14}/> Login
                </Link>
                <Link to="/register" className="inline-flex items-center gap-1.5 h-9 px-5 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold shadow-sm">
                  <UserPlus size={14}/> Sign Up
                </Link>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/account" className="flex items-center gap-2 pl-1 pr-3 h-9 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700">
                  <span className="w-7 h-7 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 grid place-items-center text-xs font-bold">{user.name?.[0]?.toUpperCase()||'U'}</span>
                  <span className="text-sm font-semibold max-w-[110px] truncate">{user.name.split(' ')[0]}</span>
                </Link>
                <button onClick={handleLogout} className="hidden lg:inline-flex items-center gap-1 h-9 px-3 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm font-medium"><LogOut size={14}/> Logout</button>
              </div>
            )}
            {/* mobile account icon */}
            <Link to={user?'/account':'/login'} className="md:hidden w-9 h-9 grid place-items-center rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"><User size={18}/></Link>
          </div>
        </div>

        {/* mobile search */}
        <form onSubmit={onSearch} className="md:hidden pb-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"/>
            <input value={q} onChange={e=> setQ(e.target.value)} placeholder="Search products..." className="w-full h-10 pl-9 pr-12 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"/>
            <button type="submit" className="absolute right-1 top-1 bottom-1 px-4 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold">Go</button>
          </div>
        </form>
      </div>

      {/* category nav */}
      <nav className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-[1440px] mx-auto px-4 xl:px-6 w-full h-11 flex items-center gap-1 overflow-x-auto no-scrollbar">
          <div className="relative shrink-0">
            <button onClick={()=> setCatOpen(!catOpen)} className="flex items-center gap-2 px-3 h-8 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold"><Menu size={14}/> All Categories <ChevronDown size={14} className={`${catOpen?'rotate-180':''} transition`}/></button>
            {catOpen && (
              <div className="absolute top-10 left-0 w-56 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl p-2 z-30">
                {categories.map(c=> <Link key={c.id} to={`/category/${c.id}`} onClick={()=> setCatOpen(false)} className="block px-3 py-2 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 text-sm">{c.name}</Link>)}
                <Link to="/brands" onClick={()=> setCatOpen(false)} className="block px-3 py-2 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 text-sm font-semibold">All Brands</Link>
              </div>
            )}
          </div>
          <div className="h-5 w-px bg-zinc-200 dark:bg-zinc-800 mx-1 shrink-0 hidden md:block"/>
          {catNav.map(c=>{
            const isActive = location.pathname.includes(c.toLowerCase().replace(' ',''));
            const to = c==='All Categories'?'/shop': c==='Deals'?'/deals': `/category/${c.toLowerCase().replace(' ','')}`;
            return <Link key={c} to={to} className={`shrink-0 px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap ${isActive?'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900':'hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300'}`}>{c}</Link>
          })}
        </div>
      </nav>

      {/* mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          <div className="p-4 grid gap-2">
            {/* prominent auth on mobile */}
            {!user ? (
              <div className="grid grid-cols-2 gap-2 mb-2">
                <Link to="/login" onClick={()=> setMobileOpen(false)} className="h-10 rounded-full border-2 border-zinc-900 dark:border-white bg-white dark:bg-zinc-900 grid place-items-center text-sm font-bold">Login</Link>
                <Link to="/register" onClick={()=> setMobileOpen(false)} className="h-10 rounded-full bg-sky-600 text-white grid place-items-center text-sm font-bold">Sign Up</Link>
              </div>
            ) : (
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border mb-2">
                <span className="w-9 h-9 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 grid place-items-center font-bold">{user.name?.[0]?.toUpperCase()}</span>
                <div className="flex-1"><p className="text-sm font-bold">{user.name}</p><p className="text-xs text-zinc-500 truncate">{user.email}</p></div>
                <button onClick={()=>{ setMobileOpen(false); handleLogout();}} className="text-xs font-semibold px-3 py-1.5 rounded-full border">Logout</button>
              </div>
            )}
            {catNav.map(c=>{
              const to = c==='All Categories'?'/shop': c==='Deals'?'/deals': `/category/${c.toLowerCase().replace(' ','')}`;
              return <Link key={c} to={to} onClick={()=> setMobileOpen(false)} className="px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm font-medium">{c}</Link>
            })}
            <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-2"/>
            <Link to="/brands" onClick={()=> setMobileOpen(false)} className="px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm">Brands</Link>
            <Link to="/about" onClick={()=> setMobileOpen(false)} className="px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm">About</Link>
            <Link to="/compare" onClick={()=> setMobileOpen(false)} className="px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm">Compare</Link>
          </div>
        </div>
      )}
    </header>
  );
}
