export const fmtPrice = (n)=> new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
export const discount = (p)=> Math.round(p.discountPercentage);
