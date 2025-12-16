import { useContext, useEffect, useState } from "react";
import { ApiContext } from "../contexts/api-context";
import { Header, PolkaDotGrid } from "../components";

export function Dictionary() {
  const { dictApiHost } = useContext(ApiContext);
  const [entries, setEntries] = useState<unknown[]>([]);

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

  return (
    <div className="bg-white text-black h-full">
      <Header />
      <div
        className="h-full overflow-y-auto overflow-x-clip pl-40"
        id="smooth-wrapper"
      >
        <div id="smooth-content">
          <PolkaDotGrid items={entries.map((e) => e.wordOrPhrase)} />
        </div>
      </div>
    </div>
  );
}
