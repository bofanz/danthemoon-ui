import { useGSAP } from "@gsap/react";
import { useEffect, useRef } from "react";
import { Header } from "../header";
import { PolkaDotGrid } from "./polka-dot-grid";
import type { PolkaDotItem } from "./polka-dot";
import { ScrollSmoother } from "gsap/ScrollSmoother";

export function Container({
  data,
}: {
  data: { theme: "xanh" | "vang" | "den"; items: PolkaDotItem[] };
}) {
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

  useEffect(() => {
    document.documentElement.dataset.theme = data.theme;
  }, []);

  return (
    <div className="bg-secondary text-black fixed top-0 left-0 bottom-0 right-0">
      <Header />
      <div
        className="h-full overflow-y-auto overflow-x-clip"
        id="smooth-wrapper"
        ref={main}
      >
        <div id="smooth-content" className="pl-40">
          <PolkaDotGrid items={data.items} />
        </div>
      </div>
    </div>
  );
}
