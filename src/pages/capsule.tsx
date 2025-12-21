import { useParams } from "react-router";
import { useContext, useState, useEffect } from "react";
import { ApiContext } from "../contexts/api-context";
import type { Capsule } from "./home";
import { Header } from "../components";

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
        console.error("Failed to fetch projects:", error);
      }
    }
    fetchData();
  }, [apiHost, id]);

  return (
    <div className="dictionary-item h-full bg-primary">
      <Header showBack showNav pageTitle={capsule ? capsule.name : id} />
      <div className="h-full overflow-y-auto overflow-x-clip pl-40 flex p-4 gap-4 text-accent">
        <div className="w-[calc(100%*1/3)] content-center"></div>
        <div className="w-[calc(100%*2/3)]pr-4">
          {capsule && capsule.content}
        </div>
      </div>
    </div>
  );
}
