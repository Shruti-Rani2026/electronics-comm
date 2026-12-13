import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { products } from '../data/products';
import { fmtPrice } from '../utils/format';
import SafeImage from '../components/ui/SafeImage';
import { authService } from '../services/authService';

const steps=['Cart','Address','Delivery','Payment','Confirmation'];

export default function Checkout(){
  const navigate=useNavigate();
  const { cart, clearCart, pushToast, placeOrder } = useStore();
  const user = authService.getCurrentUser();
  useEffect(()=>{
    if(!user){
      pushToast('Please login to checkout. Register first if you have no account.','info');
      navigate('/login', { state: { from: '/checkout' }, replace: true });
    }
  },[user]);
  if(!user){
    return (
      <div className="max-w-[720px] mx-auto px-4 xl:px-6 py-10">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border p-8 text-center">
          <p className="text-3xl">🔒</p>
          <h1 className="mt-3 text-xl font-extrabold">Login required to order</h1>
          <p className="text-sm text-zinc-500 mt-2">Without registration you cannot login, and without login you cannot place an order. Please create an account or login.</p>
          <div className="mt-6 flex gap-2 justify-center">
            <Link to="/register" className="h-11 px-7 rounded-full bg-sky-600 text-white grid place-items-center text-sm font-semibold">Sign Up</Link>
            <Link to="/login" state={{from:'/checkout'}} className="h-11 px-7 rounded-full border grid place-items-center text-sm font-semibold">Login</Link>
          </div>
        </div>
      </div>
    );
  }
  const items = cart.map(c=>{
    const p=products.find(x=> x.id===c.id);
    return p? {...p, qty:c.qty, color:c.color}:null;
  }).filter(Boolean);
  const subtotal = items.reduce((s,i)=> s + i.price * i.qty, 0);
  const deliveryFee = subtotal>5000?0:99;
  const total = subtotal + deliveryFee;

  const [step,setStep]=useState(1); // 1 address, 2 delivery, 3 payment
  const [address,setAddress]=useState({ name:'', phone:'', line:'', city:'', state:'', pin:''});
  const [delivery,setDelivery]=useState('standard');
  const [payment,setPayment]=useState('upi');
  const [order,setOrder]=useState(null);

  if(items.length===0 && !order){
    return <div className="max-w-[800px] w-full mx-auto px-4 xl:px-6 py-10 text-center bg-white dark:bg-zinc-900 rounded-2xl border mt-6"><p className="font-semibold">Your cart is empty.</p><Link to="/shop" className="mt-4 inline-flex h-10 px-6 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 items-center text-sm font-semibold">Go to Shop</Link></div>
  }

  if(order){
    return (
      <div className="max-w-[720px] mx-auto px-4 xl:px-6 py-10">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center">
          <div className="w-14 h-14 rounded-full bg-emerald-500 text-white grid place-items-center mx-auto text-xl">✓</div>
          <h1 className="mt-4 text-2xl font-extrabold">Order Placed Successfully</h1>
          <p className="text-sm text-zinc-500 mt-1">Thank you for shopping with ElectronicX.</p>
          <div className="mt-6 text-left bg-zinc-50 dark:bg-zinc-800 rounded-xl p-4 text-sm space-y-1">
            <p><span className="text-zinc-500">Order ID:</span> <span className="font-mono font-semibold">{order.id}</span></p>
            <p><span className="text-zinc-500">Estimated delivery:</span> <span className="font-semibold">{order.eta}</span></p>
            <p><span className="text-zinc-500">Total:</span> <span className="font-bold">{fmtPrice(order.total)}</span></p>
          </div>
          <div className="mt-4 space-y-2 text-left">
            {order.items.map(i=>(
              <div key={`${i.id}-${i.color}`} className="flex gap-3 items-center p-3 rounded-xl border bg-white dark:bg-zinc-900">
                <SafeImage src={i.images?.[0]} alt={i.name} product={i} className="w-12 h-12 rounded-lg object-cover border bg-zinc-50 shrink-0" fallbackText={i.name} />
                <div className="flex-1"><p className="text-sm font-semibold">{i.name}</p><p className="text-xs text-zinc-500">Qty {i.qty} • {i.color}</p></div>
                <span className="font-semibold text-sm">{fmtPrice(i.price*i.qty)}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-2 justify-center">
            <Link to="/shop" className="h-11 px-7 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 grid place-items-center text-sm font-semibold">Continue Shopping</Link>
            <Link to="/account" className="h-11 px-7 rounded-full border grid place-items-center text-sm font-semibold">View Orders</Link>
          </div>
        </div>
      </div>
    );
  }

  const canAddress = address.name && address.phone.length>=10 && address.line && address.city && address.state && address.pin.length>=5;

  const handlePlaceOrder=()=>{
    const id='EX'+Date.now().toString().slice(-8);
    const eta=new Date(Date.now()+ 4*86400000).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
    const o={ id, eta, total: total + (delivery==='express'?99:0), items:[...items], address, delivery, payment, date:new Date().toISOString(), status:'Confirmed' };
    placeOrder(o);
    clearCart();
    setOrder(o);
    pushToast('Order placed successfully!','success');
  };

  return (
    <div className="max-w-[1440px] w-full mx-auto px-4 xl:px-6 py-6">
      <div className="flex items-center gap-2 text-sm mb-6">
        {steps.map((s,idx)=>{
          const n=idx+1;
          const active = (n===1 && step>=1) || (n===2 && step>=2) || (n===3 && step>=3) || (n<=5 && order);
          const isCurrent = (n===2 && step===1) || (n===3 && step===2) || (n===4 && step===3);
          return (
            <div key={s} className="flex items-center gap-2">
              <span className={`w-7 h-7 rounded-full grid place-items-center text-xs font-bold border ${active?'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-900':'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 text-zinc-500'}`}>{n}</span>
              <span className={`hidden sm:inline text-xs font-semibold ${active?'text-zinc-900 dark:text-white':'text-zinc-400'}`}>{s}</span>
              {n<5 && <span className="w-6 sm:w-10 h-px bg-zinc-200 dark:bg-zinc-800"/>}
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-6">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
          {step===1 && (
            <div>
              <h2 className="font-bold text-lg">Shipping Address</h2>
              <div className="mt-4 grid md:grid-cols-2 gap-3">
                <label className="text-sm font-medium">Full Name<input value={address.name} onChange={e=> setAddress({...address,name:e.target.value})} placeholder="Arjun Mehta" className="mt-1 w-full h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"/></label>
                <label className="text-sm font-medium">Phone<input value={address.phone} onChange={e=> setAddress({...address,phone:e.target.value})} placeholder="98765 43210" className="mt-1 w-full h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"/></label>
                <label className="md:col-span-2 text-sm font-medium">Address<input value={address.line} onChange={e=> setAddress({...address,line:e.target.value})} placeholder="House no, street, locality" className="mt-1 w-full h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"/></label>
                <label className="text-sm font-medium">City<input value={address.city} onChange={e=> setAddress({...address,city:e.target.value})} placeholder="Mumbai" className="mt-1 w-full h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"/></label>
                <label className="text-sm font-medium">State<input value={address.state} onChange={e=> setAddress({...address,state:e.target.value})} placeholder="Maharashtra" className="mt-1 w-full h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"/></label>
                <label className="text-sm font-medium">Postal Code<input value={address.pin} onChange={e=> setAddress({...address,pin:e.target.value})} placeholder="400001" className="mt-1 w-full h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"/></label>
              </div>
              <button disabled={!canAddress} onClick={()=> setStep(2)} className="mt-6 w-full h-11 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold disabled:opacity-40">Continue to Delivery</button>
            </div>
          )}
          {step===2 && (
            <div>
              <h2 className="font-bold text-lg">Delivery Options</h2>
              <div className="mt-4 space-y-3">
                {[
                  {id:'standard', title:'Standard Delivery', desc:'3-5 business days • Free over ₹5,000', price: deliveryFee===0?0:99},
                  {id:'express', title:'Express Delivery', desc:'1-2 business days • Priority handling', price:99},
                ].map(o=>(
                  <label key={o.id} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer ${delivery===o.id?'border-zinc-900 dark:border-white bg-zinc-50 dark:bg-zinc-800':'border-zinc-200 dark:border-zinc-800'}`}>
                    <input type="radio" checked={delivery===o.id} onChange={()=> setDelivery(o.id)}/>
                    <div className="flex-1"><p className="font-semibold text-sm">{o.title}</p><p className="text-xs text-zinc-500">{o.desc}</p></div>
                    <span className="font-semibold text-sm">{o.price===0?'FREE':fmtPrice(o.price)}</span>
                  </label>
                ))}
              </div>
              <div className="mt-6 flex gap-2">
                <button onClick={()=> setStep(1)} className="flex-1 h-11 rounded-full border font-semibold">Back</button>
                <button onClick={()=> setStep(3)} className="flex-1 h-11 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold">Continue to Payment</button>
              </div>
            </div>
          )}
          {step===3 && (
            <div>
              <h2 className="font-bold text-lg">Payment Method</h2>
              <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mt-3">Demo checkout — no real payment is processed. Select any method to place order.</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  {id:'upi', label:'UPI'},
                  {id:'card', label:'Credit / Debit Card'},
                  {id:'netbanking', label:'Net Banking'},
                  {id:'cod', label:'Cash on Delivery'},
                ].map(o=>(
                  <label key={o.id} className={`p-4 rounded-xl border text-sm font-semibold cursor-pointer text-center ${payment===o.id?'border-zinc-900 dark:border-white bg-zinc-50 dark:bg-zinc-800':'border-zinc-200 dark:border-zinc-800'}`}>
                    <input type="radio" className="sr-only" checked={payment===o.id} onChange={()=> setPayment(o.id)}/>
                    {o.label}
                  </label>
                ))}
              </div>
              {payment==='card' && (
                <div className="mt-4 grid gap-3">
                  <input placeholder="Card number" className="h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm"/>
                  <div className="grid grid-cols-2 gap-3"><input placeholder="MM / YY" className="h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm"/><input placeholder="CVV" className="h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm"/></div>
                </div>
              )}
              {payment==='upi' && <input placeholder="UPI ID (e.g. name@upi)" className="mt-4 w-full h-10 px-3 rounded-xl border bg-white dark:bg-zinc-800 text-sm"/>}
              <div className="mt-6 flex gap-2">
                <button onClick={()=> setStep(2)} className="flex-1 h-11 rounded-full border font-semibold">Back</button>
                <button onClick={handlePlaceOrder} className="flex-1 h-11 rounded-full bg-sky-600 hover:bg-sky-700 text-white font-semibold">Place Order • {fmtPrice(total + (delivery==='express'?99:0))}</button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 h-fit">
          <h3 className="font-bold">Order Summary</h3>
          <div className="mt-3 space-y-2">
            {items.map(i=>(
              <div key={`${i.id}-${i.color}`} className="flex gap-3 text-sm">
                <SafeImage src={i.images?.[0]} alt={i.name} product={i} className="w-12 h-12 rounded-lg object-cover border bg-zinc-50 shrink-0" fallbackText={i.name} />
                <div className="flex-1"><p className="font-medium leading-tight line-clamp-2">{i.name}</p><p className="text-xs text-zinc-500">Qty {i.qty} • {i.color}</p></div>
                <span className="font-semibold">{fmtPrice(i.price*i.qty)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 text-sm border-t border-zinc-200 dark:border-zinc-800 pt-4">
            <div className="flex justify-between"><span className="text-zinc-500">Subtotal</span><span className="font-medium">{fmtPrice(subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-zinc-500">Delivery</span><span className="font-medium">{(delivery==='express'?99:deliveryFee)===0?'FREE':fmtPrice(delivery==='express'?99:deliveryFee)}</span></div>
            <div className="flex justify-between font-extrabold text-[16px]"><span>Total</span><span>{fmtPrice(total + (delivery==='express'?99:0))}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}



