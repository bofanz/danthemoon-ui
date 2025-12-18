import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef, useState } from "react";
import { NavLink } from "react-router";

export function PolkaDot({ item }: { item: string }) {
  const polkaDotRef = useRef<HTMLAnchorElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [xPos, setXPos] = useState(0);
  const [yPos, setYPos] = useState(0);
  const [hovered, setHovered] = useState(false);

  gsap.set(contentRef.current, { xPercent: -25, yPercent: -100 });

  useGSAP(() => {
    if (!hovered) return;
    gsap.to(contentRef.current, {
      x: xPos,
      y: yPos,
      duration: 0.5,
      ease: "power1",
    });
  }, [xPos, yPos]);

  useGSAP(() => {
    if (!hovered) {
      gsap.to(contentRef.current, {
        opacity: 0,
        display: "hidden",
      });
      return;
    }
    gsap.to(contentRef.current, {
      opacity: 1,
      display: "block",
    });
  }, [hovered]);

  return (
    <NavLink
      to={`/dictionary/${item}`}
      className="polka-dot"
      ref={polkaDotRef}
      onMouseMove={(e) => {
        setXPos(e.clientX - polkaDotRef.current!.getBoundingClientRect().left);
        setYPos(e.clientY - polkaDotRef.current!.getBoundingClientRect().top);
        setHovered(true);
      }}
      onMouseEnter={() => {
        setHovered(true);
      }}
      onMouseLeave={() => {
        setHovered(false);
      }}
    >
      <div className="polka-dot-content" ref={contentRef}>
        {item}
      </div>
    </NavLink>
  );
}
