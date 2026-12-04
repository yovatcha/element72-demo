import { Skeleton } from '@/components/ui/skeleton';

type LoadingVariant = 'home' | 'catalog' | 'product' | 'directory' | 'checkout' | 'confirmation';
function Lines() {
  return <div className="space-y-4"><Skeleton className="h-3 w-24"/><Skeleton className="h-10 w-3/4"/><Skeleton className="h-4 w-1/2"/></div>;
}
function Products() {
  return <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">{Array.from({length:8},(_,index)=><div key={index}><Skeleton className="aspect-square w-full rounded-sm"/><Skeleton className="mt-4 h-3 w-20"/><Skeleton className="mt-3 h-4 w-4/5"/><Skeleton className="mt-3 h-4 w-16"/></div>)}</div>;
}
export function PageLoading({variant='catalog'}:{variant?:LoadingVariant}) {
  return <div data-page-loading role="status" aria-label="Loading page" className={variant==='home'?'min-h-[100dvh] bg-paper':'wrap min-h-[70dvh] py-12'}>
    <span className="sr-only">Loading, please wait.</span>
    <div aria-hidden="true">
      {variant==='home'?<div className="loading-surface flex min-h-[100dvh] flex-col items-center justify-end px-6 pb-24"><Skeleton className="h-14 w-full max-w-2xl"/><Skeleton className="mt-9 h-6 w-48"/></div>:
      variant==='product'?<><Skeleton className="mb-8 h-3 w-48"/><div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr]"><Skeleton className="aspect-square w-full"/><div><Lines/><Skeleton className="mt-10 h-12 w-full"/><Skeleton className="mt-5 h-12 w-3/4"/><Skeleton className="mt-8 h-14 w-full rounded-full"/><Skeleton className="mt-8 h-24 w-full"/></div></div></>:
      variant==='checkout'?<><Lines/><div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_.7fr]"><div className="space-y-6">{[1,2,3].map(i=><Skeleton key={i} className="h-44 w-full rounded-2xl"/>)}</div><Skeleton className="h-96 w-full rounded-2xl"/></div></>:
      variant==='confirmation'?<div className="mx-auto max-w-xl py-16"><Skeleton className="mx-auto h-20 w-20 rounded-full"/><Skeleton className="mx-auto mt-8 h-10 w-3/4"/><Skeleton className="mt-6 h-5 w-full"/><Skeleton className="mx-auto mt-10 h-12 w-48 rounded-full"/></div>:
      variant==='directory'?<><Lines/><div className="mt-12 space-y-6">{[1,2,3,4,5].map(i=><div key={i} className="border-t py-7"><Skeleton className="h-6 w-1/3"/><Skeleton className="mt-4 h-3 w-2/3"/></div>)}</div></>:
      <><Lines/><Skeleton className="my-9 h-28 w-full rounded-sm"/><div className="mb-7 flex justify-between"><Skeleton className="h-4 w-20"/><Skeleton className="h-8 w-36 rounded-full"/></div><Products/></>}
    </div>
  </div>;
}
