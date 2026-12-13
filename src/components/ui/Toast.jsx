import { useStore } from '../../store/useStore';
import { CheckCircle, Info, X } from 'lucide-react';
export default function Toast(){
  const { toasts, dismissToast } = useStore();
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map(t=>(
        <div key={t.id} className={`pointer-events-auto min-w-[280px] max-w-[360px] flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border text-sm font-medium ${t.type==='success'?'bg-zinc-900 text-white border-zinc-800 dark:bg-white dark:text-zinc-900':'bg-white text-zinc-800 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-100'}`}>
          {t.type==='success'? <CheckCircle size={16} className="text-emerald-400 shrink-0"/>:<Info size={16} className="shrink-0"/>}
          <span className="flex-1">{t.message}</span>
          <button onClick={()=> dismissToast(t.id)} className="opacity-60 hover:opacity-100"><X size={14}/></button>
        </div>
      ))}
    </div>
  );
}
