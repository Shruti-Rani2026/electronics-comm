import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// central store for cart/wishlist/compare/orders/theme/toast
export const useStore = create(persist((set, get)=>({
  cart: [], // {id, qty, color}
  wishlist: [], // [productId]
  compare: [], // [productId] max 4
  orders: [],
  theme: 'light',
  toasts: [],

  // cart
  addToCart: (product, opts={qty:1, color: product.colors?.[0]})=>{
    const cart=get().cart;
    const idx=cart.findIndex(c=> c.id===product.id && c.color===opts.color);
    if(idx>=0){
      const next=[...cart]; next[idx]={...next[idx], qty: next[idx].qty + opts.qty};
      set({cart: next});
    } else {
      set({cart:[...cart, {id:product.id, qty:opts.qty, color:opts.color}]});
    }
    get().pushToast(`Added to cart — ${product.name}`,'success');
  },
  removeFromCart: (id, color)=> set({ cart: get().cart.filter(c=> !(c.id===id && (color? c.color===color:true)))}),
  updateQty: (id, color, qty)=>{
    if(qty<=0) return get().removeFromCart(id,color);
    set({ cart: get().cart.map(c=> c.id===id && c.color===color ? {...c, qty}:c)});
  },
  clearCart: ()=> set({cart:[]}),
  cartCount: ()=> get().cart.reduce((s,c)=> s+c.qty,0),

  // wishlist
  toggleWishlist: (id)=>{
    const w=get().wishlist;
    if(w.includes(id)){ set({wishlist:w.filter(x=>x!==id)}); get().pushToast('Removed from wishlist','info'); }
    else { set({wishlist:[...w,id]}); get().pushToast('Added to wishlist','success'); }
  },
  isWishlisted: (id)=> get().wishlist.includes(id),

  // compare
  toggleCompare: (id)=>{
    const c=get().compare;
    if(c.includes(id)) set({compare:c.filter(x=>x!==id)});
    else {
      if(c.length>=4){ get().pushToast('You can compare up to 4 products','info'); return; }
      set({compare:[...c,id]});
    }
  },

  // orders
  placeOrder: (order)=>{
    set({orders:[order,...get().orders]});
  },

  // theme
  toggleTheme: ()=>{
    const next=get().theme==='light'?'dark':'light';
    set({theme:next});
    if(next==='dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  },
  initTheme: ()=>{
    const t=get().theme;
    if(t==='dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  },

  // toasts
  pushToast: (message, type='success')=>{
    const id=Date.now()+Math.random();
    set({ toasts:[...get().toasts,{id,message,type}]});
    setTimeout(()=> set({ toasts: get().toasts.filter(t=> t.id!==id)}), 3000);
  },
  dismissToast: (id)=> set({ toasts: get().toasts.filter(t=> t.id!==id)}),

}),{ name:'ex_store', partialize: s=> ({cart:s.cart, wishlist:s.wishlist, compare:s.compare, orders:s.orders, theme:s.theme}) }));
