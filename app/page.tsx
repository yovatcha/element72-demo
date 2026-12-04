import Link from 'next/link';
import Image from 'next/image';
import { CampaignHero } from '@/components/campaign-hero';
import { Promotions } from '@/components/promotions';
import { getProducts, getBrands } from '@/lib/commerce';
import { ProductCard } from '@/components/product-card';
import { ACTIVITIES, brandSlug } from '@/lib/catalog';
import { ArrowUpRightIcon } from '@phosphor-icons/react/dist/ssr';

export default async function HomePage(){
 const [products,brands]=await Promise.all([getProducts(),getBrands()]);
 return <>
 <CampaignHero />
 <div className="border-y border-ink/10"><div className="wrap flex flex-wrap justify-between gap-5 py-5 text-[10px] uppercase tracking-[.16em]"><span>Footwear, clothing & everyday equipment</span><Link href="/stores">Meet us in store ↗</Link><span>Curated catalog · Concept storefront</span></div></div>
 <Promotions />
 <section className="wrap py-16 md:py-24"><SectionTitle label="01 / Just landed" title="New, for your next." href="/shop?collection=new"/><div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">{products.filter(p=>p.collections?.includes('new')).slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
 <section className="bg-paper-2 py-16 md:py-24"><div className="wrap"><SectionTitle label="02 / Follow your own route" title="What’s your kind of outside?" href="/activities"/><div className="grid gap-5 md:grid-cols-[1.35fr_1fr]">{ACTIVITIES.slice(0,2).map((a,i)=><Link href={`/activities/${a.slug}`} key={a.slug} className={`group relative min-h-[320px] overflow-hidden ${i?'md:mt-20':'md:mb-20'}`}><Image src={a.image} alt={a.name} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-ink/5"/><div className="absolute bottom-7 left-7 right-7 text-cream"><span className="text-xs">{a.text}</span><div className="mt-3 flex justify-between text-3xl">{a.name}<ArrowUpRightIcon/></div></div></Link>)}</div><div className="mt-6 flex flex-wrap gap-3">{ACTIVITIES.slice(2).map(a=><Link className="rounded-full border border-ink/20 px-6 py-3 text-sm hover:bg-ink hover:text-cream" href={`/activities/${a.slug}`} key={a.slug}>{a.name} ↗</Link>)}</div></div></section>
 <section className="wrap py-16 md:py-24"><SectionTitle label="03 / The everyday kit" title="Good gear goes everywhere." href="/shop"/><div className="grid grid-cols-2 gap-5 lg:grid-cols-4">{[products[4],products[1],products[3],products[6]].map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
 <section className="wrap border-t py-16"><SectionTitle label="04 / People who make good things" title="Independent spirits. Shared ground." href="/brands"/><div className="grid grid-cols-2 gap-x-8 md:grid-cols-4">{brands.map(b=><Link key={b} href={`/brands/${brandSlug(b)}`} className="border-b py-7 text-xl font-semibold tracking-tight hover:text-olive">{b} <span className="float-right text-sm">↗</span></Link>)}</div></section>
 <section className="wrap py-12"><div className="grid gap-8 bg-olive-deep p-8 text-cream md:grid-cols-[1.4fr_1fr] md:p-14"><h2 className="text-3xl font-medium md:text-5xl">Good to browse.<br/>Better to try on.</h2><div className="flex flex-col items-start justify-center"><p className="mb-6 max-w-sm text-sm leading-7 text-cream/70">Get a feel for your next pair. Find Element72 stores and explore the gear in person.</p><Link href="/stores" className="border-b pb-2 text-sm">Find your nearest store ↗</Link></div></div></section>
 </>;
}
function SectionTitle({label,title,href}:{label:string;title:string;href:string}){return <div className="mb-9 flex flex-wrap items-end justify-between gap-5"><div><p className="mb-4 text-[10px] uppercase tracking-[.2em] text-muted">{label}</p><h2 className="max-w-xl text-3xl font-medium tracking-tight md:text-4xl">{title}</h2></div><Link className="text-xs underline underline-offset-8" href={href}>Explore all ↗</Link></div>}
