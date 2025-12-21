import { useContext } from "react";
import { ApiContext } from "../contexts/api-context";
import { Header } from "../components";

export function Welcome() {
  const { filesApiHost } = useContext(ApiContext);

  return (
    <div className="bg-phantom text-black fixed top-0 left-0 bottom-0 right-0">
      <img
        className="welcome-bg"
        src={`${filesApiHost}/pictures/382960085_9972070269530382_7619887178465265215_n.jpg`}
      />
      <Header pageOptions={[{ label: "Enter", to: "home" }]} />
    </div>
  );
}
