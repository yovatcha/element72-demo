import { Button } from "@/components/ui/button";
import { HangTag } from "@/components/ui/hang-tag";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[70vh] flex-col items-center justify-center pt-[120px] text-center">
      <HangTag code="ERR—404">Off the map</HangTag>
      <h1 className="my-5 text-[clamp(2.5rem,6vw,4.5rem)]">Off the trail.</h1>
      <p className="mb-8 max-w-[420px] text-muted">
        We couldn&apos;t find the page you were looking for. It may have moved, or never
        existed.
      </p>
      <Button href="/" variant="rust" size="lg" withArrow>
        Back to home
      </Button>
    </div>
  );
}
