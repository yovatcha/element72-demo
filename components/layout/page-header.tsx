import type { ReactNode } from "react";

type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="mb-12">
      <p className="mb-4 text-xs uppercase tracking-widest text-olive">{eyebrow}</p>
      <h1 className="text-5xl">{title}</h1>
      {description && <p className="mt-7 max-w-xl text-sm leading-7 text-muted">{description}</p>}
    </header>
  );
}
