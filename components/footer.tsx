import Link from "next/link";

const SHOP_LINKS: [string, string][] = [
  ["New In", "/shop"],
  ["Footwear", "/shop?cat=Footwear"],
  ["Apparel", "/shop?cat=Clothing"],
  ["Outdoor Gear", "/shop?cat=Outdoor+Gear"],
  ["Sale", "/shop?cat=Sale"],
];
const SUPPORT = ["Track my order", "Shipping & returns", "Reward points", "Find a store", "FAQs"];
const CONNECT = ["Facebook", "Instagram", "LINE Official", "Newsletter"];

export function Footer() {
  return (
    <footer className="mt-10 bg-olive-deep pb-9 pt-16 text-cream sm:pt-20">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mb-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:mb-[50px] lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            <div className="mb-4 font-display text-[28px] font-bold">
              ELEMENT<span className="text-sand">72</span>
            </div>
            <p className="max-w-[280px] text-sm leading-[1.7] text-cream/60">
              Thailand&apos;s home for urban outdoor and lifestyle gear. Twenty of the
              world&apos;s best brands, one curated store.
            </p>
          </div>

          <FootCol title="Shop" className="hidden lg:block">
            {SHOP_LINKS.map(([label, href]) => (
              <li key={label} className="mb-[11px]">
                <Link
                  href={href}
                  className="text-sm text-cream/[0.78] transition-colors duration-300 hover:text-cream"
                >
                  {label}
                </Link>
              </li>
            ))}
          </FootCol>

          <FootCol title="Support">
            {SUPPORT.map((label) => (
              <li key={label} className="mb-[11px]">
                <span className="cursor-pointer text-sm text-cream/[0.78] transition-colors duration-300 hover:text-cream">
                  {label}
                </span>
              </li>
            ))}
          </FootCol>

          <FootCol title="Connect">
            {CONNECT.map((label) => (
              <li key={label} className="mb-[11px]">
                <span className="cursor-pointer text-sm text-cream/[0.78] transition-colors duration-300 hover:text-cream">
                  {label}
                </span>
              </li>
            ))}
          </FootCol>
        </div>

        <div className="flex flex-wrap justify-between gap-3.5 border-t border-cream/[0.13] pt-[26px] text-[13px] text-cream/50">
          <span>© 2026 Element72 — Concept demo</span>
          <span>Bangkok, Thailand · THB ฿</span>
        </div>
      </div>
    </footer>
  );
}

function FootCol({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <h5 className="mb-[18px] text-xs uppercase tracking-[0.16em] text-cream/50">{title}</h5>
      <ul className="list-none">{children}</ul>
    </div>
  );
}
