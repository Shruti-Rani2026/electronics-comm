import { Link } from 'react-router-dom';
import { Zap, Mail, Share2 } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../../store/useStore';
export default function Footer(){
  const [email,setEmail]=useState('');
  const { pushToast } = useStore();
  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-900 w-full">
      <div className="max-w-[1440px] mx-auto px-4 xl:px-6 w-full py-10">
        {/* newsletter */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 justify-between mb-10 border border-zinc-200 dark:border-zinc-800">
          <div>
            <h3 className="text-zinc-900 dark:text-white font-bold text-lg">Get the latest deals and tech updates.</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Subscribe to our newsletter — no spam, unsubscribe anytime.</p>
          </div>
          <form onSubmit={e=>{e.preventDefault(); if(!email.includes('@')) return pushToast('Please enter a valid email','info'); pushToast('Subscribed successfully!','success'); setEmail('');}} className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-[320px]">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"/>
              <input value={email} onChange={e=> setEmail(e.target.value)} placeholder="Enter your email" className="w-full h-11 pl-9 pr-3 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"/>
            </div>
            <button type="submit" className="h-11 px-6 rounded-full bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold">Subscribe</button>
          </form>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <span className="w-8 h-8 rounded-lg bg-white text-zinc-900 grid place-items-center"><Zap size={16} className="fill-current"/></span>
              <span className="font-extrabold text-white">Electronic<span className="text-sky-400">X</span></span>
            </Link>
            <p className="text-zinc-400 leading-relaxed">Power Your World.<br/>Premium electronics, genuine products, fast delivery across India.</p>
            <div className="flex items-center gap-2 mt-4">
              {[0,1,2,3].map((i)=>(
                <a key={i} href="#" className="w-8 h-8 grid place-items-center rounded-full bg-zinc-900 border border-zinc-800 hover:bg-zinc-800"><Share2 size={14}/></a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Shop</h4>
            <ul className="space-y-2 text-zinc-400">
              {['Smartphones','Laptops','Audio','Gaming','Cameras','Wearables'].map(x=> <li key={x}><Link to={`/category/${x.toLowerCase()}`} className="hover:text-white">{x}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Customer Service</h4>
            <ul className="space-y-2 text-zinc-400">
              <li><Link to="/about" className="hover:text-white">Contact Us</Link></li>
              <li><a href="#" className="hover:text-white">Shipping</a></li>
              <li><a href="#" className="hover:text-white">Returns</a></li>
              <li><a href="#" className="hover:text-white">Warranty</a></li>
              <li><a href="#" className="hover:text-white">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Company</h4>
            <ul className="space-y-2 text-zinc-400">
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
              <li><a href="#" className="hover:text-white">Privacy</a></li>
              <li><a href="#" className="hover:text-white">Terms</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">Connect</h4>
            <ul className="space-y-2 text-zinc-400">
              <li>Instagram</li><li>Facebook</li><li>YouTube</li><li>X</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} ElectronicX. All rights reserved. Made for educational demo.</p>
          <p className="flex items-center gap-2">Secure payments <span className="w-8 h-5 rounded bg-zinc-800 grid place-items-center text-[9px] font-bold">VISA</span><span className="w-8 h-5 rounded bg-zinc-800 grid place-items-center text-[9px] font-bold">UPI</span><span className="w-8 h-5 rounded bg-zinc-800 grid place-items-center text-[9px] font-bold">COD</span></p>
        </div>
      </div>
    </footer>
  );
}
