import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import { Login, Register } from './pages/Auth';
import Wishlist from './pages/Wishlist';
import Compare from './pages/Compare';
import Deals from './pages/Deals';
import Brands from './pages/Brands';
import About from './pages/About';
import SearchPage from './pages/SearchPage';
import CategoryPage from './pages/CategoryPage';
import Account from './pages/Account';
import Admin from './pages/Admin';
import ProtectedRoute from './components/ProtectedRoute';
import { useStore } from './store/useStore';

function NotFound(){
  return <div className="max-w-[800px] mx-auto px-4 py-10 text-center"><h1 className="text-2xl font-extrabold">Page not found</h1><p className="text-sm text-zinc-500 mt-1">The page you’re looking for doesn’t exist.</p><a href="/" className="mt-4 inline-flex h-10 px-6 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 items-center text-sm font-semibold">Go Home</a></div>
}

export default function App(){
  const initTheme = useStore(s=> s.initTheme);
  useEffect(()=>{ initTheme(); },[initTheme]);
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path="shop" element={<Shop/>}/>
          <Route path="search" element={<SearchPage/>}/>
          <Route path="product/:id" element={<ProductDetail/>}/>
          <Route path="category/:category" element={<CategoryPage/>}/>
          <Route path="deals" element={<Deals/>}/>
          <Route path="brands" element={<Brands/>}/>
          <Route path="about" element={<About/>}/>
          <Route path="cart" element={<Cart/>}/>
          <Route path="checkout" element={<ProtectedRoute><Checkout/></ProtectedRoute>}/>
          <Route path="login" element={<Login/>}/>
          <Route path="register" element={<Register/>}/>
          <Route path="account/*" element={<ProtectedRoute><Account/></ProtectedRoute>}/>
          <Route path="wishlist" element={<ProtectedRoute><Wishlist/></ProtectedRoute>}/>
          <Route path="admin/*" element={<Admin/>}/>
          <Route path="404" element={<NotFound/>}/>
          <Route path="*" element={<Navigate to="/404" replace/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
