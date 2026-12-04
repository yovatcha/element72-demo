'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Dialog } from 'radix-ui';
import { MagnifyingGlassIcon, ToteIcon, ListIcon, XIcon, ArrowUpRightIcon } from '@phosphor-icons/react';
import { useCart, selectCount } from '@/lib/cart-store';
import { useHasMounted } from '@/lib/use-has-mounted';
import { SearchDialog } from './search-dialog';
import { brandSlug, type navigation } from '@/lib/catalog';
import type { SearchItem } from '@/lib/commerce';
type Items = ReturnType<typeof navigation>;
export function Nav({searchIndex,items}:{searchIndex:SearchItem[];items:Items}) {
 const pathname = usePathname();
 const isHome = pathname === '/';
 const headerRef = useRef<HTMLElement>(null);
 const [heroState, setHeroState] = useState({ path: '/', visible: true });
 const cartOpen = useCart(state => state.drawerOpen);
 useEffect(() => {
  if (pathname !== '/') return;
  let observer: IntersectionObserver | undefined;
  let resizeObserver: ResizeObserver | undefined;
  let connected = false;
  const connect = () => {
   const hero = document.getElementById('home-hero');
   const header = headerRef.current;
   if (!hero || !header || connected) return;
   connected = true;
   const observe = () => {
    observer?.disconnect();
    observer = new IntersectionObserver(([entry]) => {
     setHeroState({ path: pathname, visible: entry.isIntersecting });
    }, { rootMargin: `-${header.offsetHeight}px 0px 0px 0px`, threshold: 0 });
    observer.observe(hero);
   };
   resizeObserver = new ResizeObserver(observe);
   resizeObserver.observe(header);
   observe();
  };
  // Route content may arrive after the shared header during navigation.
  const mutations = new MutationObserver(connect);
  mutations.observe(document.querySelector('main') ?? document.body, { childList: true, subtree: true });
  connect();
  return () => { observer?.disconnect(); resizeObserver?.disconnect(); mutations.disconnect(); };
 }, [pathname]);
 const [active,setActive]=useState<string|null>(null);
 const [mobile,setMobile]=useState(false);
 const [search,setSearch]=useState(false);
 const count=useCart(selectCount), openCart=useCart(s=>s.openDrawer), mounted=useHasMounted();
 const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
 const lastTrigger = useRef<HTMLButtonElement | null>(null);
 const cancelClose = () => {
  if (closeTimer.current) clearTimeout(closeTimer.current);
  closeTimer.current = null;
 };
 const closeMenu = () => { cancelClose(); setActive(null); };
 const scheduleClose = () => {
  cancelClose();
  closeTimer.current = setTimeout(() => setActive(null), 150);
 };
 const openMenu = (slug: string) => { cancelClose(); setActive(slug); };
 useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);
 useEffect(() => {
  if (!active) return;
  const onEscape = (event: KeyboardEvent) => {
   if (event.key === 'Escape') {
    setActive(null);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    lastTrigger.current?.focus();
   }
  };
  document.addEventListener('keydown', onEscape);
  return () => document.removeEventListener('keydown', onEscape);
 }, [active]);
 const reducedMotion = useReducedMotion();
 const heroVisible = heroState.path === pathname ? heroState.visible : true;
 const transparent = isHome && heroVisible && !active && !mobile && !search && !cartOpen;
 const selected=items.find(i=>i.slug===active);
 return <><header
 ref={headerRef}
 data-home={isHome}
 data-transparent={transparent}
 className={`site-header top-0 z-40 ${isHome ? 'fixed inset-x-0' : 'sticky'} ${transparent ? 'text-cream' : 'bg-paper text-ink'}`}
 onPointerEnter={cancelClose}
 onPointerLeave={scheduleClose}
 onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) closeMenu(); }}
 onClickCapture={event => { if ((event.target as HTMLElement).closest('a')) closeMenu(); }}
 >
 {!isHome && <div className="border-b border-ink/10 bg-olive-deep text-cream"><div className="wrap flex items-center justify-between py-2 text-[10px] tracking-widest"><span>URBAN ROOTS. OUTDOOR SPIRIT.</span><div className="flex gap-5"><Link href="/stores">FIND A STORE</Link><Link href="/help">HELP</Link></div></div></div>}
 <div className="wrap flex h-[76px] items-center justify-between gap-6"><Link href="/" aria-label="Element72 home"><Image src="/Element72logo.png" width={346} height={37} alt="Element72" priority className="nav-logo h-auto w-[170px] md:w-[215px]"/></Link>{isHome ? <div className="ml-auto hidden items-center gap-7 text-xs font-semibold tracking-wide md:flex"><Link href="/stores">Stores</Link><Link href="/help">Help</Link></div> : <span className="hidden text-xs tracking-[.2em] text-muted lg:block">GOOD GEAR. GREAT DAYS.</span>}<div className="flex items-center gap-5"><button aria-label="Search products" onClick={()=>setSearch(true)}><MagnifyingGlassIcon size={23}/></button><button aria-label={`Open cart${mounted?`, ${count} items`:''}`} className="flex items-center gap-1" onClick={openCart}><ToteIcon size={23}/><span className="text-xs">{mounted?count:0}</span></button><button className="xl:hidden" aria-label="Open menu" onClick={()=>setMobile(true)}><ListIcon size={25}/></button></div></div>
 <nav aria-label="Main navigation" className="main-nav hidden border-y border-ink/10 xl:block">
  <div className="wrap flex justify-between">
   {items.map(item => (
    <div key={item.slug} className="flex items-center" onPointerEnter={event => { if (event.pointerType === 'mouse') openMenu(item.slug); }}>
     <Link className={`py-4 text-[11px] font-semibold uppercase tracking-wider ${active === item.slug ? 'text-olive' : ''}`} href={item.href}>{item.name}</Link>
     <button
      className="px-2 py-4 text-xs"
      aria-label={`Explore ${item.name}`}
      aria-expanded={active === item.slug}
      aria-controls={active === item.slug ? 'mega-menu' : undefined}
      onClick={event => { lastTrigger.current = event.currentTarget; if (active === item.slug) closeMenu(); else openMenu(item.slug); }}
     >{active === item.slug ? '−' : '+'}</button>
    </div>
   ))}
  </div>
 </nav>
 <AnimatePresence>
 {selected && (
  <motion.section key="mega-menu"
   initial={reducedMotion ? false : { opacity: 0, y: -8 }}
   animate={{ opacity: 1, y: 0 }}
   exit={{ opacity: 0, y: reducedMotion ? 0 : -4, transition: { duration: reducedMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] } }}
   transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 30 }}
   id="mega-menu" aria-label={`${selected.name} navigation`} className="absolute inset-x-0 top-full hidden max-h-[70dvh] overflow-auto border-b bg-paper text-ink px-10 py-10 xl:block" onPointerEnter={cancelClose}>
   <motion.div key={selected.slug} initial={reducedMotion ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }} className="wrap grid grid-cols-[1fr_2fr_1fr] gap-12">
    <div>
     <h2 className="text-3xl">{selected.name}</h2>
     <p className="my-4 text-sm text-muted">Find the gear for your next good day.</p>
     <Link href={selected.href} className="text-sm underline underline-offset-8">Shop all {selected.name}</Link>
    </div>
    <div className="grid grid-cols-2 gap-4">
     {selected.links.map(link => <Link key={link.href} href={link.href} className="text-sm hover:underline">{link.label}</Link>)}
    </div>
    <div>
     <p className="mb-4 text-xs uppercase tracking-widest text-muted">Featured brands</p>
     {selected.brands.map(brand => <Link href={`/brands/${brandSlug(brand)}`} key={brand} className="mb-2 block text-sm">{brand}</Link>)}
    </div>
   </motion.div>
   <button onClick={closeMenu} className="absolute right-6 top-5" aria-label="Close menu"><XIcon size={24}/></button>
  </motion.section>
 )}
 </AnimatePresence>
 </header>
 <AnimatePresence>{selected && <motion.div key="nav-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.26, ease: [0.16, 1, 0.3, 1] }} aria-hidden="true" data-nav-overlay className="fixed inset-0 z-30 hidden xl:block" style={{ backgroundColor: 'rgba(0, 0, 0, 0.3)' }} onPointerEnter={scheduleClose} onClick={closeMenu}/>}</AnimatePresence>
 <Dialog.Root open={mobile} onOpenChange={setMobile}><Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-50 bg-ink/30"/><Dialog.Content className="fixed inset-y-0 right-0 z-50 w-full max-w-lg overflow-auto bg-paper px-6 py-8"><Dialog.Title className="mb-8 text-2xl">Explore Element72</Dialog.Title><Dialog.Description className="sr-only">Shop by category, activity or brand.</Dialog.Description><Dialog.Close className="absolute right-6 top-8" aria-label="Close menu"><XIcon size={24}/></Dialog.Close>{items.map(i=><details key={i.slug} className="border-t py-4"><summary className="cursor-pointer text-lg">{i.name}</summary><div className="flex flex-col gap-4 py-5 pl-4"><Link onClick={()=>setMobile(false)} href={i.href}>Shop all <ArrowUpRightIcon className="inline"/></Link>{i.links.map(l=><Link onClick={()=>setMobile(false)} href={l.href} key={l.href}>{l.label}</Link>)}</div></details>)}<Link onClick={()=>setMobile(false)} href="/stores" className="mt-5 block">Visit a store</Link></Dialog.Content></Dialog.Portal></Dialog.Root>
 <SearchDialog index={searchIndex} open={search} onClose={()=>setSearch(false)}/></>;
}
