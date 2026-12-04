import Link from 'next/link';
import { getProducts,getBrands } from '@/lib/commerce';
import { brandSlug } from '@/lib/catalog';
export const metadata={title:'Brands A–Z'};
export default async function Brands(){const [brands,products]=await Promise.all([getBrands(),getProducts()]);return <div className="wrap py-14"><p className="mb-4 text-xs uppercase tracking-widest text-olive">The makers behind the gear</p><h1 className="mb-7 text-5xl">Brands A–Z</h1><p className="mb-12 text-muted">Explore the brands in our curated sample catalog.</p>{brands.map(b=><Link href={`/brands/${brandSlug(b)}`} key={b} className="flex items-center justify-between border-t py-7 text-2xl"><span>{b}</span><span className="text-xs text-muted">{products.filter(p=>p.brand===b).length} products ↗</span></Link>)}</div>}
