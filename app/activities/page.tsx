import Link from 'next/link';
import { ACTIVITIES } from '@/lib/catalog';
export const metadata={title:'Shop by Activity'};
export default function Activities(){return <div className="wrap py-14"><p className="mb-4 text-xs uppercase tracking-widest text-olive">Start with what you love</p><h1 className="mb-12 text-5xl">Your day. Your way.</h1>{ACTIVITIES.map((a,i)=><Link key={a.slug} href={`/activities/${a.slug}`} className="grid items-center gap-4 border-t py-8 md:grid-cols-[80px_1fr_1fr_30px]"><span className="text-xs text-muted">0{i+1}</span><h2 className="text-3xl">{a.name}</h2><p className="text-sm text-muted">{a.text}</p><span>↗</span></Link>)}</div>}
