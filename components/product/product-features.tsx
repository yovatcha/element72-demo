import { LeafIcon, ShieldIcon, TruckIcon } from "@/components/icons";

const FEATURES = [
  { Icon: TruckIcon, text: "Shipping options and prices shown at demo checkout are illustrative." },
  { Icon: ShieldIcon, text: "Check the official website for current warranty and return terms." },
  { Icon: LeafIcon, text: "Visit a store for help choosing your size and fit." },
];

export function ProductFeatures() {
  return (
    <ul className="mt-[34px] flex flex-col gap-4 border-t border-[var(--hairline)] pt-[26px]">
      {FEATURES.map(({ Icon, text }) => (
        <li key={text} className="flex items-start gap-[13px] text-sm text-ink-soft">
          <span className="mt-px flex-shrink-0 text-olive">
            <Icon />
          </span>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}
