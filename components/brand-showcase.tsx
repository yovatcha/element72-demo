'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRightIcon } from '@phosphor-icons/react';
import { brandSlug } from '@/lib/catalog';
import type { BrandStory } from '@/lib/brand-stories';

export function BrandShowcase({ brands }: { brands: BrandStory[] }) {
  const [activeName, setActiveName] = useState(brands[0]?.name);
  const active = brands.find(brand => brand.name === activeName) ?? brands[0];

  if (!active) return null;

  return (
    <div className="brand-showcase grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
      <div className="flex flex-col">
        <p className="mb-5 text-xs text-muted">
          <span className="hidden [@media(hover:hover)]:inline">Hover to discover. Find your kind of gear.</span>
          <span className="[@media(hover:hover)]:hidden">Tap a logo. Find your kind of gear.</span>
        </p>
        <div className="grid flex-1 grid-cols-4 gap-px bg-ink/10 p-px lg:grid-cols-2">
          {brands.map((brand, index) => (
            <button
              key={brand.name}
              type="button"
              aria-label={`Preview ${brand.name}`}
              aria-pressed={active.name === brand.name}
              aria-controls="brand-preview"
              onPointerEnter={event => {
                if (event.pointerType !== 'touch') setActiveName(brand.name);
              }}
              onFocus={() => setActiveName(brand.name)}
              onClick={() => setActiveName(brand.name)}
              className={`brand-logo-tile group relative flex min-h-24 cursor-pointer flex-col items-center justify-center gap-3 px-2 py-5 transition-colors duration-300 focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-olive lg:min-h-32 lg:px-6 ${active.name === brand.name ? 'bg-paper-2' : 'bg-paper hover:bg-paper-2'}`}
            >
              <span className="absolute left-4 top-3 hidden font-mono text-[9px] text-muted/60 lg:block">0{index + 1}</span>
              <span className="relative block h-10 w-full max-w-24 lg:h-14 lg:max-w-36">
                <Image src={brand.logo} alt={brand.name} fill sizes="(min-width: 1024px) 144px, 96px" className="object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none" />
              </span>
              <span className="hidden text-[9px] text-muted lg:block">{brand.category.split(' / ')[0]}</span>
              <span className={`absolute bottom-0 left-0 h-0.5 w-full origin-left bg-olive transition-transform duration-300 ${active.name === brand.name ? 'scale-x-100' : 'scale-x-0'}`} />
            </button>
          ))}
          <Link href="/brands" className="group flex min-h-24 flex-col items-center justify-center gap-2 bg-paper px-2 py-5 text-center text-[10px] transition-colors hover:bg-paper-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-olive lg:min-h-32 lg:text-xs">
            <ArrowUpRightIcon size={24} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none" />
            Meet all makers
          </Link>
        </div>
      </div>

      <div id="brand-preview" className="relative isolate min-h-[420px] overflow-hidden bg-paper-2 lg:min-h-[560px]" role="region" aria-label="Brand campaign preview">
        {brands.map(brand => (
          <div key={brand.name} aria-hidden={brand.name !== active.name} className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${brand.name === active.name ? 'opacity-100' : 'opacity-0'}`}>
            <Image src={brand.image} alt={brand.imageAlt} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" style={{ objectPosition: brand.position }} />
          </div>
        ))}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/10" />
        <div className="absolute left-6 right-6 top-6 flex items-center justify-between text-[9px] uppercase tracking-[.18em] text-white lg:left-8 lg:right-8 lg:top-8">
          <span>The brand edit</span>
          <span className="font-mono">{String(brands.indexOf(active) + 1).padStart(2, '0')} / {String(brands.length).padStart(2, '0')}</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-6 text-white lg:p-8">
          <p className="mb-3 text-[10px] uppercase tracking-[.14em] text-white/75">{active.category}</p>
          <p className="mb-6 max-w-80 text-3xl font-medium tracking-tight md:text-4xl">{active.headline}</p>
          <Link href={`/brands/${brandSlug(active.name)}`} className="group flex items-center justify-between border-t border-white/35 pt-4 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" aria-label={`Explore ${active.name}`}>
            <span>Explore {active.name}</span>
            <ArrowUpRightIcon size={22} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none" />
          </Link>
        </div>
      </div>
    </div>
  );
}
