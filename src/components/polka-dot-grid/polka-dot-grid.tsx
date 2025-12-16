import { NavLink } from "react-router";
import { PolkaDot } from "./polka-dot";

export function PolkaDotGrid({ items }: { items: string[] }) {
  return (
    <div className="polka-dot-grid p-4 pb-6 fit-content">
      {items.map((e) => (
        <>
          <div className="polka-dot-wrapper" key={e + "a"}>
            <NavLink to={`/dictionary/${e}`}>
              <PolkaDot item={e} />
            </NavLink>
          </div>
        </>
      ))}
    </div>
  );
}
