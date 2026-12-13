export function SkeletonCard(){
  return <div className="animate-pulse bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3">
    <div className="h-44 bg-zinc-100 dark:bg-zinc-800 rounded-xl mb-3"/>
    <div className="h-3 bg-zinc-100 dark:bg-zinc-800 rounded w-1/3 mb-2"/>
    <div className="h-4 bg-zinc-100 dark:bg-zinc-800 rounded w-3/4 mb-2"/>
    <div className="h-4 bg-zinc-100 dark:bg-zinc-800 rounded w-1/2"/>
  </div>
}
export function SkeletonGrid({count=8}){
  return <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">{Array.from({length:count}).map((_,i)=><SkeletonCard key={i}/>)}</div>
}
