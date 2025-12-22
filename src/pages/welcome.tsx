import { useContext, useRef, useState } from "react";
import { ApiContext } from "../contexts/api-context";
import { Header } from "../components";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Theme } from "../constants";

export function Welcome() {
  const { filesApiHost } = useContext(ApiContext);
  const [bgLoaded, setBgLoaded] = useState<boolean>(false);
  const headerRef = useRef<HTMLDivElement>(null);
  document.documentElement.dataset.theme = Theme.XANH;

  useGSAP(() => {
    if (bgLoaded) {
      gsap.to(headerRef.current, {
        opacity: 1,
        display: "block",
        delay: 1,
      });
    }
  }, [bgLoaded]);

  return (
    <div className="bg-phantom text-black fixed top-0 left-0 bottom-0 right-0">
      <img
        className="welcome-bg"
        src={`${filesApiHost}/pictures/382960085_9972070269530382_7619887178465265215_n.jpg`}
        onLoad={() => setBgLoaded(true)}
      />
      <div ref={headerRef} className="opacity-0 hidden">
        <Header pageOptions={[{ label: "Enter", to: "capsules" }]} />
      </div>
    </div>
  );
}
