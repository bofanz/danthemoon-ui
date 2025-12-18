import { useParams } from "react-router";
import { Back } from "../components/back";
import { useContext, useState, useEffect } from "react";
import { ApiContext } from "../contexts/api-context";

export function DictionaryItem() {
  const { id } = useParams();
  const { dictApiHost } = useContext(ApiContext);
  const [entries, setEntries] = useState<any[]>([]);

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
    <div className="dictionary-item h-full bg-primary">
      <Back />
      <div className="h-full overflow-y-auto overflow-x-clip pl-40 flex p-4 gap-4 text-accent">
        <div className="w-[calc(100%*1/3)] content-center">
          <h2>{id}</h2>
        </div>
        <div className="w-[calc(100%*2/3)] content-center pr-4">
          The quick brown fox jumps over the lazy dog.
          {entries.map((entry) => (
            <span key={entry.wordOrPhrase}>{entry.wordOrPhrase}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
