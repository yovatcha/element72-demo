'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { CloseIcon } from '@/components/icons';
import { PROMOTIONS, PROMOTION_VERSION } from '@/lib/promotions';
import { useSplashReady } from '@/lib/splash-ready';

const STORAGE_KEY = 'element72:promotion-dismissed';
// Remember dismissal in this tab even when browser storage is unavailable.
const dismissedVersions = new Set<string>();
const controlClass = 'inline-flex min-h-11 items-center justify-center gap-2 px-3 text-sm transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive disabled:opacity-30 disabled:hover:bg-transparent motion-reduce:transition-none';

export function Promotions() {
  const ready = useSplashReady();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const attempted = useRef(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const promotion = PROMOTIONS[active];

  useEffect(() => {
    if (!ready || attempted.current) return;
    const frame = requestAnimationFrame(() => {
      attempted.current = true;
      let dismissed = dismissedVersions.has(PROMOTION_VERSION);
      try { dismissed ||= localStorage.getItem(STORAGE_KEY) === PROMOTION_VERSION; }
      catch { /* Storage is optional. */ }
      if (!dismissed) {
        returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        setOpen(true);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [ready]);

  function changeOpen(next: boolean) {
    if (!next) {
      dismissedVersions.add(PROMOTION_VERSION);
      try { localStorage.setItem(STORAGE_KEY, PROMOTION_VERSION); }
      catch { /* Keep the in-memory dismissal for this tab. */ }
    }
    setOpen(next);
  }

  return (
    <section id="promotions" aria-labelledby="promotions-title" className="wrap border-b border-ink/10 py-16 md:py-24">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-4 text-[10px] uppercase tracking-[.2em] text-muted">Offers for your next good day</p>
          <h2 ref={heading} id="promotions-title" tabIndex={-1} className="text-3xl font-medium tracking-tight outline-none md:text-4xl">Promotions</h2>
        </div>
        <p lang="th" className="text-sm text-muted">โปรโมชันดี ๆ กลับมาดูได้เสมอ</p>
      </div>
      <div className="grid gap-10 md:grid-cols-2 md:gap-6">
        {PROMOTIONS.map((item, index) => (
          <article key={item.id}>
            <Image src={item.image} alt={item.alt} width={1536} height={1024} sizes="(max-width: 767px) 100vw, 50vw" className="h-auto w-full" />
            <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
              <div className="min-w-0 flex-1 basis-56">
                <h3 className="text-xl font-medium tracking-tight">{item.title}</h3>
                <p lang="th" className="mt-2 text-sm leading-7 text-muted">{item.description}</p>
              </div>
              <button type="button" aria-haspopup="dialog" aria-label={`ดูรายละเอียด ${item.title}`} onClick={event => {
                attempted.current = true;
                returnFocus.current = event.currentTarget;
                setActive(index);
                setOpen(true);
              }} className={`${controlClass} border-b border-ink/30 px-0`} lang="th">ดูรายละเอียด <span aria-hidden="true">↗</span></button>
            </div>
          </article>
        ))}
      </div>

      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogContent showCloseButton={false} className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto rounded-none bg-paper p-0 text-ink sm:max-w-3xl motion-reduce:animate-none" onOpenAutoFocus={event => {
          event.preventDefault();
          closeButton.current?.focus();
        }} onCloseAutoFocus={event => {
          event.preventDefault();
          const target = returnFocus.current;
          (target?.isConnected && target !== document.body ? target : heading.current)?.focus({ preventScroll: true });
        }}>
          <DialogClose ref={closeButton} aria-label="ปิดประกาศโปรโมชัน" className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-paper/95 text-ink shadow-sm transition-colors hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2 motion-reduce:transition-none"><CloseIcon width={20} height={20} /></DialogClose>
          <div aria-live="polite" aria-atomic="true">
            <Image src={promotion.image} alt={promotion.alt} width={1536} height={1024} loading="eager" sizes="(max-width: 767px) 100vw, 768px" className="h-auto w-full" />
            <div className="px-5 pt-5 md:px-7">
              <DialogTitle className="text-xl leading-snug md:text-2xl">{promotion.title}</DialogTitle>
              <DialogDescription lang="th" className="mt-2 leading-7 text-muted">{promotion.description}</DialogDescription>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between border-t border-ink/10 px-3 py-3 md:px-5">
            <button type="button" className={controlClass} disabled={active === 0} onClick={() => setActive(index => index - 1)} lang="th"><span aria-hidden="true">←</span> ก่อนหน้า</button>
            <span className="text-xs tabular-nums" aria-label={`โปรโมชัน ${active + 1} จาก ${PROMOTIONS.length}`}>{active + 1} / {PROMOTIONS.length}</span>
            <button type="button" className={controlClass} disabled={active === PROMOTIONS.length - 1} onClick={() => setActive(index => index + 1)} lang="th">ถัดไป <span aria-hidden="true">→</span></button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
