'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { CampaignSlideshow } from './campaign-slideshow';

export function CampaignHero() {
  const stage = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ['start start', 'end end'],
  });
  const [contentHidden, setContentHidden] = useState(false);
  const hiddenRef = useRef(false);
  useMotionValueEvent(scrollYProgress, 'change', progress => {
    const hidden = progress >= 0.99;
    if (hidden !== hiddenRef.current) {
      hiddenRef.current = hidden;
      setContentHidden(hidden);
    }
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [1, 1, 0]);

  return (
    <section ref={stage} id="home-hero" aria-labelledby="home-hero-title" className="campaign-hero campaign-scroll-stage relative isolate bg-olive-deep text-cream">
      <div className="campaign-sticky-scene sticky top-0 flex min-h-[100dvh] items-end justify-center overflow-clip px-6 pb-[max(4rem,10dvh)] pt-44 text-center">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(15,19,17,0.48)_0%,rgba(15,19,17,0.08)_30%,rgba(15,19,17,0.04)_46%,rgba(15,19,17,0.60)_100%)]"/>
        <CampaignSlideshow
          contentStyle={{ y: reducedMotion ? 0 : contentY, opacity: reducedMotion ? 1 : contentOpacity }}
          contentHidden={!reducedMotion && contentHidden}
        >
        <div className="relative w-full">
          <h1
            id="home-hero-title"
            className="mx-auto max-w-6xl text-[36px] font-semibold leading-[1.08] tracking-[-.035em] md:text-[clamp(44px,4.5vw,64px)]"
          >
            A little city.<span className="block sm:inline"> A little wild.</span>
          </h1>
          <div className="mt-7 flex justify-center gap-8 md:mt-9 md:gap-10">
            <Link href="/shop?audience=Men" className="campaign-link pointer-events-auto inline-flex items-center gap-2 py-2 text-base font-semibold md:text-lg">Men <ArrowRightIcon size={23}/></Link>
            <Link href="/shop?audience=Women" className="campaign-link pointer-events-auto inline-flex items-center gap-2 py-2 text-base font-semibold md:text-lg">Women <ArrowRightIcon size={23}/></Link>
          </div>
        </div>
        </CampaignSlideshow>
      </div>
    </section>
  );
}
