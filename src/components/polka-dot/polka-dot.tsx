import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { NavLink } from "react-router";

export interface PolkaDotItem {
  id: string;
  route: string;
  label: string;
  [key: string]: unknown;
}

export function PolkaDot({ item }: { item: PolkaDotItem }) {
  const polkaDotRef = useRef<HTMLAnchorElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
  const xTo = useRef<Function | null>(null),
    // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
    yTo = useRef<Function | null>(null);

  gsap.set(contentRef.current, { xPercent: -25, yPercent: -100 });

  const { contextSafe } = useGSAP(() => {
    xTo.current = gsap.quickTo(contentRef.current, "x", {
      duration: 0.5,
      ease: "power1",
    });
    yTo.current = gsap.quickTo(contentRef.current, "y", {
      duration: 0.5,
      ease: "power1",
    });
  }, []);

  useGSAP(() => {
    if (!hovered) {
      gsap.to(contentRef.current, {
        opacity: 0,
        display: "hidden",
      });
      gsap.to(bgRef.current, {
        backgroundColor: "var(--color-primary)",
        filter: "blur(8px)",
        duration: 1,
      });
      return;
    }
    gsap.to(contentRef.current, {
      opacity: 1,
      display: "block",
    });
    gsap.to(bgRef.current, {
      backgroundColor: "var(--color-accent)",
      filter: "blur(0px)",
      duration: 1,
    });
  }, [hovered]);

  const moveContent = contextSafe((x: number, y: number) => {
    xTo.current?.(x);
    yTo.current?.(y);
  });

  return (
    <>
      <NavLink
        to={item.route}
        className="polka-dot"
        ref={polkaDotRef}
        onMouseMove={(e: ReactMouseEvent) => {
          // This is due to PolkaDot being inside ScrollSmoother
          moveContent(
            e.clientX - polkaDotRef.current!.getBoundingClientRect().left,
            e.clientY - polkaDotRef.current!.getBoundingClientRect().top
          );
        }}
        onMouseEnter={() => {
          setHovered(true);
        }}
        onMouseLeave={() => {
          setHovered(false);
        }}
      >
        <div className="polka-dot-content" ref={contentRef}>
          {item.label}
        </div>
        <div className="polka-dot-bg" ref={bgRef}></div>
      </NavLink>
    </>
  );
}
