import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { HELP_LINKS, HELP_TOPICS } from "@/data/help";

export const metadata: Metadata = { title: "Help & buying guides" };

export default function HelpPage() {
  return (
    <PageContainer className="max-w-4xl">
      <PageHeader eyebrow="A little help goes a long way" title="Good questions." />

      {HELP_TOPICS.map(({ question, answer }) => (
        <details key={question} className="border-t py-6">
          <summary className="text-xl">{question}</summary>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted">{answer}</p>
        </details>
      ))}

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {HELP_LINKS.map(({ name, href }) => (
          <a key={href} className="border-b py-4 text-sm" href={href}>
            {name} · Official website ↗
          </a>
        ))}
      </div>

      <Link className="mt-10 inline-block underline underline-offset-8" href="/stores">
        Get help in store ↗
      </Link>
    </PageContainer>
  );
}
