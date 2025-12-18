import { NavLink } from "react-router";

export function Back() {
  const backText = "Back";

  return (
    <div className="p-4 absolute left-0 flex flex-col justify-center h-full z-100 text-accent">
      <NavLink
        to={"/dictionary"}
        className="font-din-next-lt-pro uppercase text-2xl font-bold hover:underline"
      >
        {backText}
      </NavLink>
    </div>
  );
}
