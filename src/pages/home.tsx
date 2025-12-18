import { useEffect } from "react";
import { Header } from "../components/header";

export default function Home() {
  useEffect(() => {
    document.documentElement.dataset.theme = "default";
  }, []);

  return (
    <div className="bg-secondary text-black fixed top-0 left-0 bottom-0 right-0">
      <Header />
    </div>
  );
}
