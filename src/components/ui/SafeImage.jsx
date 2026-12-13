import { useState } from 'react';
import { ProductVisual, CategoryVisual } from '../../utils/imageGenerator';

export default function SafeImage({ src, alt='', className='', fallbackText='No Image', product=null, category=null, variant=0, ...props }){
  const [err,setErr]=useState(false);
  if(err && product){
    return <ProductVisual product={product} variant={variant} className={className}/>;
  }
  if(err && category){
    return <CategoryVisual category={category} className={className}/>;
  }
  const fb=`https://via.placeholder.com/600x600.png?text=${encodeURIComponent(fallbackText)}`;
  return <img src={err? fb : (src||fb)} alt={alt} className={`${className} object-cover`} onError={()=> setErr(true)} loading="lazy" {...props} />;
}
