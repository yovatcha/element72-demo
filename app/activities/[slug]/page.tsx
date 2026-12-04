import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ACTIVITIES,shopUrl } from '@/lib/catalog';
import { getProducts } from '@/lib/commerce';
import { ProductCard } from '@/components/product-card';
export default async function Activity({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const a=ACTIVITIES.find(a=>a.slug===slug);if(!a)notFound();const products=await getProducts({activity:slug});return <div className="wrap py-14"><Link className="text-xs" href="/activities">Shop by Activity</Link><h1 className="mb-5 mt-8 text-5xl">{a.name}</h1><p className="mb-8 text-muted">{a.text}</p><Link href={shopUrl({activity:slug})} className="mb-10 inline-block text-sm underline underline-offset-8">Filter {products.length} products ↗</Link><div className="grid grid-cols-2 gap-6 lg:grid-cols-4">{products.map(p=><ProductCard product={p} key={p.id}/>)}</div></div>}
