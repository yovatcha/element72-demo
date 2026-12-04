import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBrands,getProducts } from '@/lib/commerce';
import { brandSlug,shopUrl } from '@/lib/catalog';
import { ProductCard } from '@/components/product-card';
export default async function Brand({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const brands=await getBrands();const brand=brands.find(b=>brandSlug(b)===slug);if(!brand)notFound();const products=await getProducts({brands:[brand]});return <div className="wrap py-14"><Link href="/brands" className="text-xs">Brands A–Z / {brand}</Link><h1 className="mb-6 mt-8 text-5xl">{brand}</h1><Link className="mb-10 inline-block text-sm underline underline-offset-8" href={shopUrl({brand})}>Filter {products.length} products ↗</Link><div className="grid grid-cols-2 gap-6 lg:grid-cols-4">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div></div>}
