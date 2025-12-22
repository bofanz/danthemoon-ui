import { useContext, useEffect, useState } from "react";
import { Header, PolkaDotContainer } from "../components";
import { ApiContext } from "../contexts/api-context";
import { useSearchParams } from "react-router";
import { CAPSULE_CATEGORY_THEME_MAP, Theme } from "../constants";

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

export default function Capsules() {
  const { apiHost } = useContext(ApiContext);
  const [capsules, setCapsules] = useState<Capsule[]>([]);
  const [capsuleCategories, setcapsuleCategories] = useState<CapsuleCategory[]>(
    []
  );
  const [searchParams] = useSearchParams();

  useEffect(() => {
    async function fetchCapsuleCategories() {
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
    fetchCapsuleCategories();
  }, [apiHost]);

  useEffect(() => {
    async function fetchCapsules() {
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
    fetchCapsules();
  }, [apiHost, searchParams]);

  useEffect(() => {
    const theme =
      CAPSULE_CATEGORY_THEME_MAP[searchParams.get("category") as string] ||
      Theme.XANH;
    document.documentElement.dataset.theme = theme;
  }, [searchParams]);

  return (
    <>
      <Header
        showCurrent
        showNav
        pageSearchOptions={[
          { label: "Everything", searchParams: {} },
          ...capsuleCategories.map((cC) => ({
            label: cC.name,
            searchParams: { category: cC.id },
          })),
        ]}
      />
      <PolkaDotContainer
        items={capsules.map((c) => ({
          id: c.id,
          route: `${c.id}`,
          label: c.name,
        }))}
      />
    </>
  );
}
