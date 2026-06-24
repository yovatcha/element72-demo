import { baht } from "@/lib/format";

// Price display with optional strikethrough old price and "Save ฿X" pill (PDP).
export function Price({
  price,
  oldPrice,
  showSave = false,
  className = "",
}: {
  price: number;
  oldPrice?: number;
  showSave?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span>{baht(price)}</span>
      {oldPrice && (
        <span className="font-normal text-muted line-through">{baht(oldPrice)}</span>
      )}
      {oldPrice && showSave && (
        <span className="rounded-full bg-rust px-2.5 py-[5px] text-xs font-bold tracking-[0.04em] text-white">
          Save {baht(oldPrice - price)}
        </span>
      )}
    </span>
  );
}
