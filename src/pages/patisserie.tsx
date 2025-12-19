import { useContext, useEffect, useState } from "react";
import { ApiContext } from "../contexts/api-context";
import { Container } from "../components/polka-dot/polka-dot-container";

export interface DictionaryItem {
  wordOrPhrase: string;
  definition: string;
  exampleSentence: string;
}

export function Patisserie() {
  const { dictApiHost } = useContext(ApiContext);
  const [items, setItems] = useState<DictionaryItem[]>([]);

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
        setItems(data);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      }
    }
    fetchProjects();
  }, [dictApiHost]);

  return (
    <Container
      data={{
        items: items.map((e) => ({
          id: e.wordOrPhrase,
          route: `/patisserie/${e.wordOrPhrase}`,
          label: e.wordOrPhrase,
        })),
        theme: "vang",
      }}
    />
  );
}
