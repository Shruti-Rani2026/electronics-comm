import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Zap, Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import { authService } from '../services/authService';
import { useStore } from '../store/useStore';

function BrandPanel(){
  return (
    <div className="hidden lg:flex flex-col justify-between p-10 bg-zinc-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-600/20 via-transparent to-violet-600/20"/>
      <div className="relative">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-xl bg-white text-zinc-900 grid place-items-center"><Zap size={16} className="fill-current"/></span>
          <span className="font-extrabold text-lg">Electronic<span className="text-sky-400">X</span></span>
        </Link>
        <h2 className="mt-10 text-3xl font-black leading-tight">Technology<br/>made simple.</h2>
        <p className="mt-3 text-zinc-300 text-sm leading-relaxed">Join thousands of customers who trust ElectronicX for genuine products, secure payments and fast delivery.</p>
        <ul className="mt-8 space-y-3 text-sm text-zinc-300">
          <li>✓ Genuine products with warranty</li>
          <li>✓ Secure checkout & easy returns</li>
          <li>✓ Fast delivery across India</li>
        </ul>
      </div>
      <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&h=500&fit=crop" alt="Premium electronics collection" className="relative mt-8 rounded-2xl object-cover h-48 w-full border border-white/10" loading="lazy"/>
    </div>
  );
}

export function Login(){
  const navigate=useNavigate();
  const location=useLocation();
  const { pushToast } = useStore();
  const from = location.state?.from || '/';
  const msg = location.state?.msg;
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [show,setShow]=useState(false); const [loading,setLoading]=useState(false); const [error,setError]=useState('');
  const onSubmit=async(e)=>{
    e.preventDefault(); setError(''); setLoading(true);
    try{ await authService.login({email,password}); pushToast('Welcome back!','success'); navigate(from, { replace:true }); }
    catch(err){ setError(err.message); }
    finally{ setLoading(false); }
  };
  return (
    <div className="w-full flex-1 flex items-center justify-center p-4 md:p-6 bg-[#f8f9fb] dark:bg-[#0f0f12]">
      <div className="w-full max-w-[1180px] grid lg:grid-cols-[1.05fr_0.95fr] bg-white dark:bg-zinc-900 rounded-[24px] border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm min-h-[560px]">
      <BrandPanel/>
      <div className="p-6 md:p-10 flex flex-col justify-center">
        <h1 className="text-2xl font-extrabold">Welcome back</h1>
        <p className="text-sm text-zinc-500 mt-1">Sign in to your ElectronicX account.</p>
        {msg && <p className="text-xs mt-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl px-3 py-2 text-amber-800 dark:text-amber-300">{msg}</p>}
        <p className="text-xs mt-3 bg-zinc-50 dark:bg-zinc-800 border rounded-xl px-3 py-2">Without register you cannot login. Please <Link to="/register" className="underline font-semibold text-sky-600">Sign Up</Link> first if you are new.<br/>Demo admin: <span className="font-mono">admin@electronicx.com / admin123</span></p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium">Email
            <span className="relative block mt-1"><Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"/><input value={email} onChange={e=> setEmail(e.target.value)} type="email" placeholder="you@example.com" className="w-full h-11 pl-9 pr-3 rounded-xl border bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"/></span>
          </label>
          <label className="block text-sm font-medium">Password
            <span className="relative block mt-1"><Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"/><input value={password} onChange={e=> setPassword(e.target.value)} type={show?'text':'password'} placeholder="••••••••" className="w-full h-11 pl-9 pr-9 rounded-xl border bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"/><button type="button" onClick={()=> setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400">{show? <EyeOff size={16}/>:<Eye size={16}/>}</button></span>
          </label>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" className="rounded"/> Remember me</label>
            <a href="#" onClick={e=>{e.preventDefault(); pushToast('Password reset link sent to your email (demo)','info')}} className="text-sky-600 hover:underline font-medium">Forgot password?</a>
          </div>
          {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">{error}</p>}
          <button type="submit" disabled={loading} className="w-full h-11 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold disabled:opacity-60">{loading?'Signing in...':'Login'}</button>
        </form>
        <p className="text-sm text-center mt-4 text-zinc-500">Don't have an account? <Link to="/register" className="text-sky-600 font-semibold hover:underline">Create account</Link></p>
      </div>
      </div>
    </div>
  );
}

export function Register(){
  const navigate=useNavigate();
  const location=useLocation();
  const { pushToast } = useStore();
  const from = location.state?.from || '/';
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [confirm,setConfirm]=useState(''); const [show,setShow]=useState(false); const [loading,setLoading]=useState(false); const [error,setError]=useState('');
  const onSubmit=async(e)=>{
    e.preventDefault(); setError('');
    if(password!==confirm) return setError('Passwords do not match.');
    setLoading(true);
    try{ await authService.register({name,email,password}); pushToast('Account created! You are now logged in.','success'); navigate(from, { replace:true }); }
    catch(err){ setError(err.message); }
    finally{ setLoading(false); }
  };
  return (
    <div className="w-full flex-1 flex items-center justify-center p-4 md:p-6 bg-[#f8f9fb] dark:bg-[#0f0f12]">
      <div className="w-full max-w-[1180px] grid lg:grid-cols-[1.05fr_0.95fr] bg-white dark:bg-zinc-900 rounded-[24px] border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm min-h-[620px]">
      <BrandPanel/>
      <div className="p-6 md:p-10 flex flex-col justify-center">
        <h1 className="text-2xl font-extrabold">Create account</h1>
        <p className="text-sm text-zinc-500 mt-1">Join ElectronicX today. Without Sign Up you cannot Login, and without Login you cannot order.</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <label className="block text-sm font-medium">Full name
            <span className="relative block mt-1"><User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"/><input value={name} onChange={e=> setName(e.target.value)} placeholder="Arjun Mehta" className="w-full h-11 pl-9 pr-3 rounded-xl border bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"/></span>
          </label>
          <label className="block text-sm font-medium">Email
            <span className="relative block mt-1"><Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"/><input value={email} onChange={e=> setEmail(e.target.value)} type="email" placeholder="you@example.com" className="w-full h-11 pl-9 pr-3 rounded-xl border bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"/></span>
          </label>
          <label className="block text-sm font-medium">Password
            <span className="relative block mt-1"><Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"/><input value={password} onChange={e=> setPassword(e.target.value)} type={show?'text':'password'} placeholder="••••••••" className="w-full h-11 pl-9 pr-9 rounded-xl border bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm"/><button type="button" onClick={()=> setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400">{show? <EyeOff size={16}/>:<Eye size={16}/>}</button></span>
          </label>
          <label className="block text-sm font-medium">Confirm password
            <input value={confirm} onChange={e=> setConfirm(e.target.value)} type={show?'text':'password'} placeholder="••••••••" className="w-full h-11 px-3 rounded-xl border bg-white dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm mt-1"/>
          </label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" required className="rounded"/> I agree to the <a href="#" className="text-sky-600 hover:underline">Terms</a> & <a href="#" className="text-sky-600 hover:underline">Privacy</a></label>
          {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">{error}</p>}
          <button type="submit" disabled={loading} className="w-full h-11 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-semibold disabled:opacity-60">{loading?'Creating...':'Create account'}</button>
        </form>
        <p className="text-sm text-center mt-4 text-zinc-500">Already have an account? <Link to="/login" className="text-sky-600 font-semibold hover:underline">Login</Link></p>
      </div>
      </div>
    </div>
  );
}
