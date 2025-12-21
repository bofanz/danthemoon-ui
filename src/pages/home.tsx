import { useContext, useEffect, useState } from "react";
import { Header, PolkaDotContainer } from "../components";
import { ApiContext } from "../contexts/api-context";

export interface Capsule {
  id: string;
  name: string;
  date: string;
  category: string;
  content: string;
}

export default function Home() {
  const { apiHost } = useContext(ApiContext);
  const [capsules, setCapsules] = useState<Capsule[]>([]);
  const [options, setOptions] = useState<{ label: string; to: string }[]>([]);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch(`${apiHost}/capsules`, {
          method: "GET",
        });
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setCapsules(data);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      }
    }
    fetchProjects();
  }, [apiHost]);

  useEffect(() => {
    setOptions(
      [...new Set(capsules.map((c) => c.category))].map((c) => ({
        label: c,
        to: "",
      }))
    );
  }, [capsules]);

  return (
    <>
      <Header showCurrent showNav pageOptions={options} />
      <PolkaDotContainer
        data={{
          items: capsules.map((c) => ({
            id: c.id,
            route: `${c.id}`,
            label: c.name,
          })),
          theme: "xanh",
        }}
      />
    </>
  );
}
