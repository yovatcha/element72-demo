import Link from 'next/link';
import { getProducts } from '@/lib/commerce';
import type { ProductQuery,SortOption } from '@/lib/commerce';
import { ProductCard } from '@/components/product-card';
import { CatalogFilters } from '@/components/catalog-filters';
import { SortSelect } from '@/components/sort-select';
import { ACTIVITIES } from '@/lib/catalog';
export const metadata={title:'Shop the collection',robots:{index:false}};
export default async function ShopPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const raw=await searchParams; const str=(k:string)=>typeof raw[k]==='string'?raw[k] as string:undefined;
 const number=(k:string)=>str(k)&&Number.isFinite(Number(str(k)))?Number(str(k)):undefined;
 const sort:SortOption=str('sort')==='low'?'low':str('sort')==='high'?'high':'featured';
 const query:ProductQuery={cat:str('cat'),brands:Array.isArray(raw.brand)?raw.brand:str('brand')?[str('brand')!]:[],audience:str('audience'),activity:str('activity'),subcategory:str('subcategory'),collection:str('collection'),q:str('q'),size:str('size'),color:str('color'),min:number('min'),max:number('max'),sort};
 const [products,all]=await Promise.all([getProducts(query),getProducts()]);
 const title=query.q?`Results for “${query.q}”`:query.collection==='new'?'New & Trending':query.subcategory??query.audience??ACTIVITIES.find(a=>a.slug===query.activity)?.name??query.brands?.join(', ')??'';
 return <div className="wrap py-12"><p className="mb-8 text-xs text-muted"><Link href="/">Home</Link> / <Link href="/shop">Shop</Link></p><div className="mb-8 flex flex-wrap items-end justify-between gap-5"><div><p className="mb-3 text-[10px] uppercase tracking-widest text-olive">Selected for your everyday</p><h1 className="text-4xl md:text-5xl">{title||query.cat||'The full collection'}</h1></div><p className="text-xs text-muted">Curated sample catalog · {all.length} products</p></div><CatalogFilters products={all}/><div className="mb-7 flex items-center justify-between"><p className="text-sm" aria-live="polite">{products.length} products</p><SortSelect sort={sort}/></div>{products.length?<div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="border-b py-20"><h2 className="text-2xl">A different route might help.</h2><p className="my-4 text-muted">No products match this combination in our sample catalog. Try removing a filter.</p><Link href="/shop" className="underline underline-offset-8">Browse all products</Link></div>}</div>
}
