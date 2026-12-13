import { useEffect, useState } from 'react';
export default function useCountdown(targetDate){
  const [diff,setDiff]=useState(()=> Math.max(0, targetDate - Date.now()));
  useEffect(()=>{
    const id=setInterval(()=> setDiff(Math.max(0, targetDate - Date.now())), 1000);
    return ()=> clearInterval(id);
  },[targetDate]);
  const total=Math.floor(diff/1000);
  const h=String(Math.floor(total/3600)).padStart(2,'0');
  const m=String(Math.floor((total%3600)/60)).padStart(2,'0');
  const s=String(total%60).padStart(2,'0');
  return {h,m,s, ended: diff===0};
}
