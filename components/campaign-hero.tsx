'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { CampaignSlideshow } from './campaign-slideshow';

// Plain text CTA: a hairline draws in under the label on hover and the arrow nudges forward.
function HeroTextLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="group pointer-events-auto inline-flex items-center gap-2.5 py-2 font-heading text-lg font-semibold tracking-[-.01em] text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream md:text-xl"
    >
      <span className="relative">
        {children}
        <span
          aria-hidden
          className="absolute inset-x-0 -bottom-1.5 h-px origin-left scale-x-0 bg-cream transition-transform duration-500 ease-brand group-hover:scale-x-100 motion-reduce:transition-none"
        />
      </span>
      <ArrowRightIcon
        aria-hidden
        size={18}
        weight="light"
        className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-brand motion-safe:group-hover:translate-x-1"
      />
    </Link>
  );
}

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
            className="font-heading mx-auto max-w-6xl text-[36px] font-semibold leading-[1.08] tracking-[-.035em] md:text-[clamp(44px,4.5vw,64px)]"
          >
            A little city.<span className="block sm:inline"> A little wild.</span>
          </h1>
          <div className="mt-7 flex flex-col items-center gap-3 md:mt-9 md:flex-row md:justify-center md:gap-10">
            <HeroTextLink href="/shop">Shop the collection</HeroTextLink>
            <HeroTextLink href="/activities">Explore activities</HeroTextLink>
          </div>
        </div>
        </CampaignSlideshow>
      </div>
    </section>
  );
}
