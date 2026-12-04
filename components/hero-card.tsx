"use client";

import Image from "next/image";
import Link from "next/link";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { ArrowIcon } from "@/components/icons";
import { HangTag } from "@/components/ui/hang-tag";

// Interactive 3D product card for the hero. White card holding a
// background-removed product render that lifts off the surface on hover.
export function HeroCard({
  src,
  alt,
  eyebrow,
  code,
  name,
  price,
  href = "/shop",
}: {
  src: string;
  alt: string;
  eyebrow: string;
  code: string;
  name: string;
  price: string;
  href?: string;
}) {
  return (
    <CardContainer className="py-0" containerClassName="py-0">
      <CardBody className="group/card relative h-auto w-full min-w-[400px] rounded-[28px] border border-black/[0.06] bg-white p-7 shadow-[0_30px_60px_-25px_rgba(20,18,14,0.45)]">
        <CardItem translateZ={60} className="w-fit">
          <HangTag code={code}>{eyebrow}</HangTag>
        </CardItem>

        <CardItem
          translateZ={90}
          className="mt-4 w-full"
        >
          <div className="relative aspect-square w-full">
            <Image
              src={src}
              alt={alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-contain drop-shadow-[0_24px_30px_rgba(20,18,14,0.22)]"
            />
          </div>
        </CardItem>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <CardItem
              as="h3"
              translateZ={40}
              className="font-display text-xl font-semibold leading-tight text-ink"
            >
              {name}
            </CardItem>
            <CardItem
              translateZ={30}
              className="mt-1 font-display text-lg font-semibold text-ink-soft"
            >
              {price}
            </CardItem>
          </div>

          <CardItem
            as={Link}
            href={href}
            translateZ={50}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-cream transition-colors duration-300 ease-brand hover:bg-rust"
            aria-label={`Shop ${name}`}
          >
            <ArrowIcon />
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>
  );
}
