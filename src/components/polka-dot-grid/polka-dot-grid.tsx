import { PolkaDot } from "./polka-dot";

export function PolkaDotGrid({ items }: { items: string[] }) {
  return (
    <div className="polka-dot-grid p-4 pb-6 fit-content">
      {items.map((e) => (
        <div className="polka-dot-wrapper" key={e + "a"}>
          <PolkaDot item={e} />
        </div>
      ))}
      {/* Delete this duplicate mapping */}
      {items.map((e) => (
        <div className="polka-dot-wrapper" key={e + "a"}>
          <PolkaDot item={e} />
        </div>
      ))}
    </div>
  );
}
