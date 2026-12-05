"use client";

import { Popover } from "radix-ui";
import { InfoIcon } from "@phosphor-icons/react";
import { CloseIcon } from "@/components/icons";

export function ProductQuickPeek({ name, details }: { name: string; details: readonly string[] }) {
  return (
    <Popover.Root>
      <Popover.Trigger
        aria-label={`Details for ${name}`}
        className="absolute right-2 top-2 z-20 flex min-h-8 cursor-pointer items-center justify-center rounded-full bg-paper px-2.5 text-xs font-semibold text-ink shadow-sm ring-1 ring-ink/10 hover:bg-paper-2 data-[state=open]:bg-olive data-[state=open]:text-cream max-[380px]:min-w-8 pointer-coarse:min-h-11 pointer-coarse:min-w-11"
      >
        <span className="max-[380px]:hidden">Details</span>
        <InfoIcon aria-hidden="true" className="hidden size-4 max-[380px]:block" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          aria-label={`Details for ${name}`}
          align="end"
          sideOffset={6}
          collisionPadding={12}
          className="z-50 flex w-52 max-w-[calc(100vw-1.5rem)] items-start gap-1 rounded-lg bg-rust-deep py-2 pl-3 pr-2 text-cream shadow-lg"
        >
          <ul className="min-w-0 flex-1 space-y-1 py-1 text-xs leading-snug">
            {details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
          <Popover.Close
            aria-label="Close details"
            className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/15 focus-visible:outline-cream focus-visible:outline-offset-0 pointer-coarse:size-11"
          >
            <CloseIcon aria-hidden="true" className="size-4" />
          </Popover.Close>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
