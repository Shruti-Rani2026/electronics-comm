import { NavLink, Routes, Route, Navigate, Link } from 'react-router-dom';
import { authService } from '../services/authService';
import { products as initialProducts } from '../data/products';
import { useState } from 'react';
import { useStore } from '../store/useStore';
import SafeImage from '../components/ui/SafeImage';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Package, ShoppingCart, Users, AlertTriangle } from 'lucide-react';

function Guard({children}){
  const u=authService.getCurrentUser();
  if(!u || u.role!=='admin') return <div className="max-w-[800px] w-full mx-auto px-4 xl:px-6 py-10"><div className="bg-white dark:bg-zinc-900 rounded-2xl border p-10 text-center"><h2 className="font-bold text-lg">Admin access required</h2><p className="text-sm text-zinc-500 mt-1">Login as admin@electronicx.com / admin123 to view this page.</p><Link to="/login" className="mt-4 inline-flex h-10 px-6 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 items-center text-sm font-semibold">Login as Admin</Link></div></div>
  return children;
}

const salesData=[{name:'Mon',sales:42000},{name:'Tue',sales:38000},{name:'Wed',sales:56000},{name:'Thu',sales:48000},{name:'Fri',sales:72000},{name:'Sat',sales:89000},{name:'Sun',sales:65000}];
const catData=[{name:'Smartphones',value:35},{name:'Laptops',value:25},{name:'Audio',value:15},{name:'Gaming',value:12},{name:'TV',value:8},{name:'Others',value:5}];
const COLORS=['#0ea5e9','#22c55e','#f59e0b','#8b5cf6','#ef4444','#64748b'];

function Dashboard(){
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {label:'Total Sales', value:'₹12,84,500', icon:Package, trend:'+12%'},
          {label:'Orders', value:'342', icon:ShoppingCart, trend:'+8%'},
          {label:'Customers', value:'1,284', icon:Users, trend:'+5%'},
          {label:'Low Stock', value:'7', icon:AlertTriangle, trend:'—'},
        ].map(c=>(
          <div key={c.label} className="bg-white dark:bg-zinc-900 rounded-2xl border p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-semibold tracking-widest text-zinc-500">{c.label.toUpperCase()}</span><c.icon size={16} className="text-zinc-400"/></div>
            <p className="mt-2 text-xl font-black">{c.value}</p><p className="text-xs text-emerald-600 font-semibold">{c.trend} vs last week</p>
          </div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-4">
          <h3 className="font-bold text-sm">Sales Overview</h3>
          <div className="h-[220px] mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}><XAxis dataKey="name" tick={{fontSize:11}}/><YAxis tick={{fontSize:11}}/><Tooltip/><Line type="monotone" dataKey="sales" stroke="#0ea5e9" strokeWidth={2} dot={false}/></LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-4">
          <h3 className="font-bold text-sm">Category Sales</h3>
          <div className="h-[220px] mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={catData} dataKey="value" nameKey="name" outerRadius={80}>{catData.map((_,i)=> <Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Pie><Tooltip/></PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-4">
        <h3 className="font-bold text-sm">Order Trends</h3>
        <div className="h-[200px] mt-3">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesData}><XAxis dataKey="name" tick={{fontSize:11}}/><YAxis tick={{fontSize:11}}/><Tooltip/><Bar dataKey="sales" fill="#0ea5e9" radius={[6,6,0,0]}/></BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function ProductsAdmin(){
  const [list,setList]=useState(initialProducts);
  const [editing,setEditing]=useState(null);
  const [form,setForm]=useState({name:'', price:'', stock:''});
  const { pushToast }=useStore();
  const startAdd=()=>{ setEditing('new'); setForm({name:'', price:'', stock:''}); };
  const startEdit=(p)=>{ setEditing(p.id); setForm({name:p.name, price:String(p.price), stock:String(p.stock)}); };
  const save=()=>{
    if(editing==='new'){
      const np={id: Date.now(), name: form.name||'New Product', brand:'Generic', category:'accessories', description:'New product', price:Number(form.price)||9999, originalPrice:Number(form.price)||9999, discountPercentage:0, rating:4.5, reviewCount:0, stock:Number(form.stock)||10, featured:false, bestseller:false, newArrival:true, tags:[], colors:['Black'], specifications:{}, whatsInBox:[]};
      setList([np,...list]); pushToast('Product added','success');
    } else {
      setList(list.map(p=> p.id===editing? {...p, name:form.name, price:Number(form.price)||p.price, stock:Number(form.stock)||p.stock}:p)); pushToast('Product updated','success');
    }
    setEditing(null);
  };
  const remove=(id)=>{ setList(list.filter(p=> p.id!==id)); pushToast('Product deleted','info'); };
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-4">
      <div className="flex items-center justify-between"><h3 className="font-bold">Products</h3><button onClick={startAdd} className="h-9 px-4 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-semibold">Add Product</button></div>
      {editing && (
        <div className="mt-4 p-4 rounded-xl border bg-zinc-50 dark:bg-zinc-800 grid md:grid-cols-3 gap-3">
          <input value={form.name} onChange={e=> setForm({...form,name:e.target.value})} placeholder="Name" className="h-9 px-3 rounded-xl border bg-white dark:bg-zinc-900 text-sm"/>
          <input value={form.price} onChange={e=> setForm({...form,price:e.target.value})} placeholder="Price" type="number" className="h-9 px-3 rounded-xl border bg-white dark:bg-zinc-900 text-sm"/>
          <input value={form.stock} onChange={e=> setForm({...form,stock:e.target.value})} placeholder="Stock" type="number" className="h-9 px-3 rounded-xl border bg-white dark:bg-zinc-900 text-sm"/>
          <button onClick={save} className="h-9 rounded-full bg-sky-600 text-white text-sm font-semibold">Save</button>
          <button onClick={()=> setEditing(null)} className="h-9 rounded-full border text-sm font-semibold">Cancel</button>
        </div>
      )}
      <div className="mt-4 overflow-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead><tr className="text-left text-xs tracking-widest text-zinc-500"><th className="py-2">Product</th><th>Price</th><th>Stock</th><th>Category</th><th>Actions</th></tr></thead>
          <tbody>
            {list.slice(0,12).map(p=>(
              <tr key={p.id} className="border-t border-zinc-100 dark:border-zinc-800">
                <td className="py-2 flex items-center gap-2"><SafeImage src={p.images?.[0]} alt={p.name} product={p} className="w-8 h-8 rounded-lg object-cover border bg-zinc-50 shrink-0 inline-block" fallbackText={p.name} />{p.name}</td>
                <td>₹{p.price.toLocaleString('en-IN')}</td>
                <td>{p.stock}</td>
                <td className="capitalize">{p.category}</td>
                <td className="flex gap-1 py-2"><button onClick={()=> startEdit(p)} className="px-2 py-1 rounded-full border text-xs font-semibold">Edit</button><button onClick={()=> remove(p.id)} className="px-2 py-1 rounded-full bg-red-500 text-white text-xs font-semibold">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OrdersAdmin(){
  const { orders }=useStore();
  const demo=orders.length? orders : [{id:'EX10001', status:'Processing', total:34990},{id:'EX10002', status:'Shipped', total:129999}];
  const [statusMap,setStatusMap]=useState({});
  const { pushToast }=useStore();
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-4">
      <h3 className="font-bold">Orders</h3>
      <div className="mt-4 space-y-2">
        {demo.map(o=>(
          <div key={o.id} className="flex items-center gap-3 p-3 rounded-xl border">
            <span className="font-mono font-bold text-sm">{o.id}</span>
            <span className="text-sm">• ₹{o.total.toLocaleString('en-IN')}</span>
            <select value={statusMap[o.id]||o.status} onChange={e=>{setStatusMap({...statusMap,[o.id]:e.target.value}); pushToast(`Order ${o.id} → ${e.target.value}`,'success')}} className="ml-auto h-8 px-2 rounded-full border text-xs font-semibold bg-white dark:bg-zinc-800">
              {['Processing','Confirmed','Shipped','Out for Delivery','Delivered','Cancelled'].map(s=> <option key={s}>{s}</option>)}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}

function Customers(){ return <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-6"><h3 className="font-bold">Customers</h3><p className="text-sm text-zinc-500 mt-2">Demo customer list — integrate with Java/MySQL Users table. PBKDF2 passwords stored as salt:hash.</p><div className="mt-4 space-y-2 text-sm"><div className="p-3 rounded-xl border flex justify-between"><span>admin@electronicx.com (admin)</span><span className="text-xs px-2 py-1 rounded-full bg-zinc-900 text-white">Admin</span></div><div className="p-3 rounded-xl border flex justify-between"><span>arjun@example.com</span><span className="text-xs px-2 py-1 rounded-full border">User</span></div></div></div> }

export default function Admin(){
  return (
    <Guard>
      <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-6">
        <h1 className="text-2xl font-extrabold">Admin</h1>
        <div className="mt-6 grid lg:grid-cols-[220px_1fr] gap-6">
          <nav className="bg-white dark:bg-zinc-900 rounded-2xl border p-2 h-fit sticky top-[132px]">
            {[
              ['/admin','Dashboard'],
              ['/admin/products','Products'],
              ['/admin/orders','Orders'],
              ['/admin/customers','Customers'],
              ['/admin/reports','Reports'],
            ].map(([to,label])=>(
              <NavLink key={to} to={to} end={to==='/admin'} className={({isActive})=>`block px-3 py-2 rounded-xl text-sm font-medium ${isActive?'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900':'hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}>{label}</NavLink>
            ))}
          </nav>
          <div>
            <Routes>
              <Route index element={<Dashboard/>}/>
              <Route path="products" element={<ProductsAdmin/>}/>
              <Route path="orders" element={<OrdersAdmin/>}/>
              <Route path="customers" element={<Customers/>}/>
              <Route path="categories" element={<div className="bg-white dark:bg-zinc-900 rounded-2xl border p-6">Categories — manage via products (demo)</div>}/>
              <Route path="reports" element={<Dashboard/>}/>
            </Routes>
          </div>
        </div>
      </div>
    </Guard>
  );
}



