import { useParams } from "react-router";
import { useContext, useState, useEffect } from "react";
import { ApiContext } from "../contexts/api-context";
import type { Capsule } from "./capsules";
import { Header } from "../components";
import { CAPSULE_CATEGORY_THEME_MAP, Theme } from "../constants";

export function Capsule() {
  const { id } = useParams();
  const { apiHost } = useContext(ApiContext);
  const [capsule, setCapsule] = useState<Capsule | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`${apiHost}/capsules/${id}`, {
          method: "GET",
        });
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setCapsule(data);
      } catch (error) {
        console.error("Failed to fetch the capsule:", error);
      }
    }
    fetchData();
  }, [apiHost, id]);

  useEffect(() => {
    document.documentElement.dataset.theme =
      CAPSULE_CATEGORY_THEME_MAP[capsule?.category as string] || Theme.XANH;
  }, [capsule]);

  return (
    <div className="dictionary-item h-full bg-primary">
      <Header showBack showNav pageTitle={capsule ? capsule.name : id} />
      <div className="h-full overflow-y-auto overflow-x-clip pl-40 p-4 gap-4 text-accent grid grid-cols-[repeat(4,1fr)]">
        <div></div>
        <div className="col-span-3 font-stretch-condensed text-xl">
          {capsule && capsule.content}
        </div>
      </div>
    </div>
  );
}
