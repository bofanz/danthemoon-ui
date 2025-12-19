import { useContext, useEffect, useRef, useState } from "react";
import { ApiContext } from "../contexts/api-context";
import { Header, PolkaDotGrid } from "../components";
import { useGSAP } from "@gsap/react";
import { ScrollSmoother } from "gsap/ScrollSmoother";

export interface DictionaryItem {
  wordOrPhrase: string;
  definition: string;
  exampleSentence: string;
}

export function Dictionary() {
  const { dictApiHost } = useContext(ApiContext);
  const [entries, setEntries] = useState<DictionaryItem[]>([]);
  const main = useRef(null);
  const smoother = useRef(null);

  useGSAP(
    () => {
      // @ts-expect-error ignored
      smoother.current = ScrollSmoother.create({
        smooth: 2,
        effects: true,
      });
    },
    { scope: main }
  );

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch(`${dictApiHost}/entries`, {
          method: "GET",
        });
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setEntries(data);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      }
    }
    fetchProjects();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = "xanh";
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
          <PolkaDotGrid
            items={entries.map((e) => ({
              id: e.wordOrPhrase,
              route: `/dictionary/${e.wordOrPhrase}`,
              label: e.wordOrPhrase,
            }))}
          />
        </div>
      </div>
    </div>
  );
}
