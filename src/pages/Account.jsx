import { useState } from 'react';
import { NavLink, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { useStore } from '../store/useStore';
import { products } from '../data/products';
import SafeImage from '../components/ui/SafeImage';
import { fmtPrice } from '../utils/format';
import { Package, Truck, MapPin, CheckCircle2, Clock } from 'lucide-react';

function Guard({children}){
  const u=authService.getCurrentUser();
  if(!u) return <Navigate to="/login" replace/>;
  return children;
}

function Sidebar(){
  const navigate=useNavigate();
  const { pushToast } = useStore();
  const u=authService.getCurrentUser();
  const logout=()=>{ authService.logout(); pushToast('Logged out','info'); navigate('/'); };
  const linkCls=({isActive})=>`block px-3 py-2 rounded-xl text-sm font-medium ${isActive?'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900':'hover:bg-zinc-100 dark:hover:bg-zinc-800'}`;
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-4 h-fit">
      <div className="flex items-center gap-3">
        <span className="w-10 h-10 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 grid place-items-center font-bold">{u?.name?.[0]||'U'}</span>
        <div><p className="font-semibold text-sm">{u?.name}</p><p className="text-xs text-zinc-500">{u?.email}</p></div>
      </div>
      <nav className="mt-4 grid gap-1">
        <NavLink to="/account/profile" className={linkCls}>Profile</NavLink>
        <NavLink to="/account/orders" className={linkCls}>Orders</NavLink>
        <NavLink to="/account/wishlist" className={linkCls}>Wishlist</NavLink>
        <NavLink to="/account/addresses" className={linkCls}>Addresses</NavLink>
        <NavLink to="/account/security" className={linkCls}>Security</NavLink>
        <NavLink to="/account/notifications" className={linkCls}>Notifications</NavLink>
      </nav>
      <button onClick={logout} className="mt-4 w-full h-9 rounded-full border text-sm font-semibold">Logout</button>
    </div>
  );
}

function Profile(){
  const u=authService.getCurrentUser();
  const { pushToast }=useStore();
  const [name,setName]=useState(u?.name||''); const [phone,setPhone]=useState('98765 43210');
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-6">
      <h2 className="font-bold">Profile</h2>
      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <label className="text-sm font-medium">Full name<input value={name} onChange={e=> setName(e.target.value)} className="mt-1 w-full h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm"/></label>
        <label className="text-sm font-medium">Email<input value={u?.email||''} disabled className="mt-1 w-full h-10 px-3 rounded-xl border bg-zinc-100 dark:bg-zinc-800 text-sm opacity-70"/></label>
        <label className="text-sm font-medium">Phone<input value={phone} onChange={e=> setPhone(e.target.value)} className="mt-1 w-full h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm"/></label>
        <label className="text-sm font-medium">Role<input value={u?.role||'user'} disabled className="mt-1 w-full h-10 px-3 rounded-xl border bg-zinc-100 dark:bg-zinc-800 text-sm opacity-70 capitalize"/></label>
      </div>
      <button onClick={()=> pushToast('Profile updated','success')} className="mt-6 h-10 px-6 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold">Save changes</button>
    </div>
  );
}
const statusColor={Processing:'bg-amber-100 text-amber-700',Confirmed:'bg-sky-100 text-sky-700',Shipped:'bg-violet-100 text-violet-700','Out for Delivery':'bg-orange-100 text-orange-700',Delivered:'bg-emerald-100 text-emerald-700',Cancelled:'bg-red-100 text-red-700'};
const TRACK_STEPS=[
  {label:'Order Confirmed', desc:'We have received your order', icon:Package},
  {label:'Shipped', desc:'Your parcel has left our warehouse', icon:Truck},
  {label:'Out for Delivery', desc:'Out with the delivery partner', icon:MapPin},
  {label:'Delivered', desc:'Delivered to your address', icon:CheckCircle2},
];
function trackIndex(status){
  if(status==='Delivered') return 3;
  if(status==='Out for Delivery') return 2;
  if(status==='Shipped') return 1;
  return 0;
}
function expectedDate(o){
  const fromEta=o.eta? new Date(o.eta):null;
  if(fromEta && !isNaN(fromEta.getTime())) return fromEta;
  return new Date(new Date(o.date||Date.now()).getTime()+4*86400000);
}
function fmtDate(d){ return new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'}); }

function TrackPanel({ order }){
  const idx=trackIndex(order.status);
  const cancelled=order.status==='Cancelled';
  const base=new Date(order.date||Date.now()).getTime();
  const stepDate=(i)=> fmtDate(base+i*86400000);
  return (
    <div className="mt-3 rounded-xl border bg-zinc-50 dark:bg-zinc-800 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-bold flex items-center gap-2"><Truck size={15} className="text-sky-600"/> Tracking</p>
        <p className="text-xs text-zinc-500">Expected delivery: <span className="font-semibold text-zinc-900 dark:text-white">{fmtDate(expectedDate(order))}</span></p>
      </div>
      {cancelled ? <p className="mt-3 text-sm font-semibold text-red-600">This order was cancelled.</p> : (
        <ol className="mt-4">
          {TRACK_STEPS.map((s,i)=>{
            const done=i<=idx; const Icon=s.icon;
            return (
              <li key={s.label} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className={`w-7 h-7 grid place-items-center rounded-full border-2 ${done?'bg-emerald-500 border-emerald-500 text-white':'bg-white dark:bg-zinc-900 border-zinc-300 dark:border-zinc-600 text-zinc-400'}`}><Icon size={13}/></span>
                  {i<TRACK_STEPS.length-1 && <span className={`w-0.5 flex-1 min-h-[26px] ${i<idx?'bg-emerald-500':'bg-zinc-200 dark:bg-zinc-700'}`}/>}
                </div>
                <div className="pb-4">
                  <p className={`text-sm font-semibold ${done?'':'text-zinc-400'}`}>{s.label}</p>
                  <p className="text-xs text-zinc-500">{done? stepDate(i) : s.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

function Orders(){
  const { orders } = useStore();
  const [open,setOpen]=useState(null);
  const merged = orders.length? orders : [
    {id:'EX10001', date:new Date().toISOString(), eta:new Date(Date.now()+2*86400000).toISOString(), total:34990, status:'Delivered', items:[products[11]]},
    {id:'EX10002', date:new Date(Date.now()-86400000*2).toISOString(), eta:new Date(Date.now()+2*86400000).toISOString(), total:129999, status:'Shipped', items:[products[1]]},
  ];
  if(merged.length===0) return <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-10 text-center"><p className="font-semibold">Your order history is empty.</p><Link to="/shop" className="mt-4 inline-flex h-10 px-6 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 items-center text-sm font-semibold">Start Shopping</Link></div>
  return (
    <div className="space-y-3">
      {merged.map(o=>(
        <div key={o.id} className="bg-white dark:bg-zinc-900 rounded-2xl border p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono font-bold text-sm">{o.id}</p>
            <span className={`text-xs font-bold px-2 py-1 rounded-full border ${statusColor[o.status]||'bg-zinc-100'}`}>{o.status}</span>
          </div>
          <p className="text-xs text-zinc-500">{new Date(o.date).toLocaleDateString('en-IN')} • {fmtPrice(o.total)}</p>
          <p className="mt-2 text-xs flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300"><Clock size={13} className="text-sky-600"/> Expected delivery: <span className="font-semibold text-zinc-900 dark:text-white">{fmtDate(expectedDate(o))}</span></p>
          <div className="mt-3 flex gap-2 overflow-auto">
            {(o.items||[]).map(it=>(
              <div key={it.id} className="flex items-center gap-2 p-2 rounded-xl border bg-zinc-50 dark:bg-zinc-800 shrink-0">
                <SafeImage src={it.images?.[0]} alt={it.name} product={it} className="w-10 h-10 rounded-lg object-cover border bg-white shrink-0" fallbackText={it.name} />
                <span className="text-xs font-medium max-w-[140px] truncate">{it.name}</span>
              </div>
            ))}
          </div>
          <button onClick={()=> setOpen(open===o.id? null : o.id)} className="mt-3 h-9 px-4 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-semibold inline-flex items-center gap-1.5">
            <Truck size={13}/> {open===o.id? 'Hide Tracking' : 'Track Order'}
          </button>
          {open===o.id && <TrackPanel order={o}/>}
        </div>
      ))}
    </div>
  );
}
function Addresses(){
  const { pushToast }=useStore();
  return <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-6"><h2 className="font-bold">Addresses</h2><p className="text-sm text-zinc-500 mt-1">Manage delivery addresses. Default address is used at checkout.</p><div className="mt-4 p-4 rounded-xl border bg-zinc-50 dark:bg-zinc-800"><p className="font-semibold text-sm">Home</p><p className="text-sm text-zinc-600 dark:text-zinc-400">123, Marine Drive, Mumbai, Maharashtra 400001 • 98765 43210</p></div><button onClick={()=> pushToast('Address added','success')} className="mt-4 h-9 px-4 rounded-full border text-sm font-semibold">Add new address</button></div>
}
function Security(){
  const { pushToast }=useStore();
  return <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-6"><h2 className="font-bold">Security</h2><div className="mt-4 grid gap-3 max-w-[400px]"><input placeholder="Current password" type="password" className="h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm"/><input placeholder="New password" type="password" className="h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm"/><input placeholder="Confirm new password" type="password" className="h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm"/><button onClick={()=> pushToast('Password updated','success')} className="h-10 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold">Update password</button></div><p className="text-xs text-zinc-500 mt-3">Passwords are stored with PBKDF2-SHA512 + per-user salt (100k iterations) in the Java backend — never in plain text.</p></div>
}
function Notifications(){
  return <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-6"><h2 className="font-bold">Notifications</h2><div className="mt-4 space-y-3 text-sm"><label className="flex items-center justify-between p-3 rounded-xl border"><span>Order updates</span><input type="checkbox" defaultChecked/></label><label className="flex items-center justify-between p-3 rounded-xl border"><span>Deals & offers</span><input type="checkbox" defaultChecked/></label><label className="flex items-center justify-between p-3 rounded-xl border"><span>Newsletter</span><input type="checkbox"/></label></div></div>
}
function WishlistTab(){
  const { wishlist }=useStore();
  const items=products.filter(p=> wishlist.includes(p.id));
  return <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-6"><h2 className="font-bold">Wishlist</h2>{items.length===0? <p className="text-sm text-zinc-500 mt-2">No saved products.</p>:<div className="mt-4 grid grid-cols-2 gap-3">{items.map(p=> <Link key={p.id} to={`/product/${p.id}`} className="flex gap-3 p-3 rounded-xl border hover:bg-zinc-50 dark:hover:bg-zinc-800"><SafeImage src={p.images?.[0]} alt={p.name} product={p} className="w-14 h-14 rounded-lg object-cover border bg-zinc-50 shrink-0" fallbackText={p.name} /><span className="text-sm font-medium">{p.name}</span></Link>)}</div>}</div>
}

export default function Account(){
  return (
    <Guard>
      <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-6">
        <h1 className="text-2xl font-extrabold">My Account</h1>
        <div className="mt-6 grid lg:grid-cols-[280px_1fr] gap-6">
          <Sidebar/>
          <div>
            <Routes>
              <Route index element={<Navigate to="profile" replace/>}/>
              <Route path="profile" element={<Profile/>}/>
              <Route path="orders" element={<Orders/>}/>
              <Route path="wishlist" element={<WishlistTab/>}/>
              <Route path="addresses" element={<Addresses/>}/>
              <Route path="security" element={<Security/>}/>
              <Route path="notifications" element={<Notifications/>}/>
            </Routes>
          </div>
        </div>
      </div>
    </Guard>
  );
}


