import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { PolkaDotGrid } from "./polka-dot-grid";
import type { PolkaDotItem } from "./polka-dot";
import { ScrollSmoother } from "gsap/ScrollSmoother";

export function PolkaDotContainer({ items }: { items: PolkaDotItem[] }) {
  const main = useRef(null);
  const smoother = useRef<ScrollSmoother | null>(null);

  useGSAP(
    () => {
      smoother.current = ScrollSmoother.create({
        smooth: 2,
        effects: true,
      });
    },
    { scope: main }
  );

  return (
    <div className="bg-secondary text-black fixed top-0 left-0 bottom-0 right-0">
      <div
        className="h-full overflow-y-auto overflow-x-clip"
        id="smooth-wrapper"
        ref={main}
      >
        <div id="smooth-content" className="pl-40 flex justify-end">
          <PolkaDotGrid items={items} />
        </div>
      </div>
    </div>
  );
}
