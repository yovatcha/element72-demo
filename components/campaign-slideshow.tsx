'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, type MotionStyle } from 'framer-motion';
import { PauseIcon, PlayIcon } from '@phosphor-icons/react';

const SLIDES = [
  {
    src: '/products/banner-website/ChatGPT%20Image%20Dec%204%2C%202026%2C%2004_18_21%20PM.png',
    alt: 'A hiker in olive pants and a patterned shirt steps onto a mossy rock in a cedar forest, KEEN boots filling the foreground',
    name: 'Cedar forest step',
  },
  {
    src: '/products/banner-website/ChatGPT%20Image%20Dec%204%2C%202026%2C%2002_21_48%20PM.png',
    alt: 'A man in a black jacket and olive pants walks a wet village road under a black umbrella, with wooden houses and misty hills behind him',
    name: 'Rainy village walk',
  },
  {
    src: '/products/banner-website/ChatGPT%20Image%20Dec%204%2C%202026%2C%2004_32_18%20PM.png',
    alt: 'A man in a cream tee, navy shorts, and sunglasses strides across rocks on a dry grassy hillside under a clear blue sky',
    name: 'Dry hillside stride',
  },
  {
    src: '/products/banner-website/ChatGPT%20Image%20Dec%204%2C%202026%2C%2003_19_47%20PM.png',
    alt: 'Two hikers laugh together on a wildflower trail, with a forested mountainside rising behind them',
    name: 'Wildflower trail',
  },
  {
    src: '/products/banner-website/ChatGPT%20Image%20Dec%204%2C%202026%2C%2002_31_37%20PM.png',
    alt: 'A family laughs around a lantern at a nighttime campsite, with a glowing tent in the pine forest behind them',
    name: 'Night camp',
  }
];

export function CampaignSlideshow({ children, contentStyle, contentHidden = false }: {
  children?: ReactNode;
  contentStyle?: MotionStyle;
  contentHidden?: boolean;
}) {
  const [{ active, previous }, setSlide] = useState<{ active: number; previous: number | null }>({ active: 0, previous: null });
  const [ready, setReady] = useState(() => SLIDES.map(() => false));
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const container = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    }, { threshold: 0.1 });
    if (container.current) observer.observe(container.current);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    if (paused || focused || !visible || !tabVisible || document.hidden || reducedMotion !== false || !ready.every(Boolean)) return;
    const timer = setTimeout(() => setSlide(current => ({ active: (current.active + 1) % SLIDES.length, previous: current.active })), 5000);
    return () => clearTimeout(timer);
  }, [active, paused, focused, visible, tabVisible, reducedMotion, ready]);

  return (
    <div ref={container} className="absolute inset-0" role="group" aria-roledescription="carousel" aria-label="Element72 campaign photography" data-campaign-slide={active + 1}>
      <div className="absolute inset-0 isolate">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.src}
            aria-hidden={active !== index}
            className="campaign-slide absolute inset-0"
            onContextMenu={event => event.preventDefault()}
            onDragStart={event => event.preventDefault()}
            onCopy={event => event.preventDefault()}
            // Fade the incoming image over an opaque outgoing image, in either direction.
            style={{
              opacity: active === index || previous === index ? 1 : 0,
              zIndex: active === index ? 1 : 0,
              transition: active === index ? undefined : 'none',
            }}
            onTransitionEnd={event => {
              if (event.target !== event.currentTarget || event.propertyName !== 'opacity') return;
              setSlide(current => current.active === index ? { ...current, previous: null } : current);
            }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              draggable={false}
              sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
              preload={index === 0}
              loading={index === 0 ? undefined : 'eager'}
              onLoad={() => setReady(previous => previous[index] ? previous : previous.map((value, i) => i === index || value))}
              className="pointer-events-none object-cover object-[49%_center] md:object-center"
            />
          </div>
        ))}
      </div>
      <motion.div
        className="campaign-copy absolute inset-0 z-10 pointer-events-none"
        style={contentStyle}
        inert={contentHidden}
        aria-hidden={contentHidden ? true : undefined}
      >
        <div className="absolute inset-0 flex items-end justify-center px-6 pb-[max(4rem,10dvh)] pt-44 text-center">
          {children}
        </div>
      <div
        className="campaign-controls pointer-events-auto absolute inset-x-0 bottom-5 flex items-center justify-center gap-2 text-cream"
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        aria-label="Campaign slideshow controls"
      >
        {SLIDES.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show ${slide.name}`}
            aria-pressed={active === index}
            disabled={!ready[index]}
            className="grid h-10 w-10 place-items-center rounded-full focus-visible:outline-white disabled:opacity-40"
            onClick={() => {
              setSlide(current => current.active === index ? current : { active: index, previous: current.active });
              setPaused(true);
            }}
          >
            <span className={`h-1 w-6 rounded-full transition-opacity duration-500 ${active === index ? 'opacity-100' : 'opacity-40'}`} style={{ backgroundColor: 'currentColor' }}/>
          </button>
        ))}
        <button
          type="button"
          aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          aria-pressed={paused}
          disabled={!!reducedMotion}
          onClick={() => setPaused(value => !value)}
          className="grid h-10 w-10 place-items-center rounded-full focus-visible:outline-white disabled:opacity-40"
          title={reducedMotion ? 'Automatic transitions disabled by reduced motion preference' : undefined}
        >
          {paused ? <PlayIcon size={16}/> : <PauseIcon size={16}/>}
        </button>
      </div>
      </motion.div>
    </div>
  );
}
