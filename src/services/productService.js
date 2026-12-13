import { products, categories, brands, searchProducts, getProductById } from '../data/products';

// Service layer - mock now, Axios later without UI changes
const delay = (ms=120)=> new Promise(r=> setTimeout(r, ms));

export const productService = {
  async getAll(){ await delay(80); return [...products]; },
  async getById(id){ await delay(80); return getProductById(id) || null; },
  async search(q){ await delay(80); return searchProducts(q); },
  async getByCategory(cat){ await delay(80); return products.filter(p=> p.category===cat); },
  async getFeatured(){ await delay(50); return products.filter(p=> p.featured); },
  async getBestsellers(){ await delay(50); return products.filter(p=> p.bestseller); },
  async getNewArrivals(){ await delay(50); return products.filter(p=> p.newArrival); },
  async getDeals(){ await delay(50); return products.filter(p=> p.discountPercentage>=10).sort((a,b)=> b.discountPercentage-a.discountPercentage); },
  getCategories(){ return categories; },
  getBrands(){ return brands; },
};
