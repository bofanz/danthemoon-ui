import { useContext, useEffect, useState } from "react";
import { Header, PolkaDotContainer } from "../components";
import { ApiContext } from "../contexts/api-context";
import { useSearchParams, type URLSearchParamsInit } from "react-router";

export interface Capsule {
  id: string;
  name: string;
  date: string;
  category: string;
  content: string;
}

export interface CapsuleCategory {
  id: string;
  name: string;
}

export default function Home() {
  const { apiHost } = useContext(ApiContext);
  const [capsules, setCapsules] = useState<Capsule[]>([]);
  const [capsuleCategories, setcapsuleCategories] = useState<CapsuleCategory[]>(
    []
  );

  const [options, setOptions] = useState<
    { label: string; searchParams: URLSearchParamsInit }[]
  >([]);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch(`${apiHost}/capsule-categories`, {
          method: "GET",
        });
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setcapsuleCategories(data);
      } catch (error) {
        console.error("Failed to fetch capsule categories:", error);
      }
    }
    fetchProjects();
  }, [apiHost]);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch(
          `${apiHost}/capsules?${new URLSearchParams(searchParams)}`,
          {
            method: "GET",
          }
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setCapsules(data);
      } catch (error) {
        console.error("Failed to fetch capsules:", error);
      }
    }
    fetchProjects();
  }, [apiHost, searchParams]);

  return (
    <>
      <Header
        showCurrent
        showNav
        pageSearchOptions={capsuleCategories.map((cC) => ({
          label: cC.name,
          searchParams: { category: cC.id },
        }))}
      />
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
