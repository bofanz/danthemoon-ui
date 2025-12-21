import { PolkaDot, type PolkaDotItem } from "./polka-dot";

export function PolkaDotGrid({ items }: { items: PolkaDotItem[] }) {
  return (
    <div className="polka-dot-grid p-4 pb-6 fit-content">
      {items.map((e) => (
        <>
          <div className="polka-dot-wrapper" key={e.id}>
            <PolkaDot item={e} />
          </div>
          <div className="polka-dot-wrapper" key={e.id + "-2"}>
            <PolkaDot item={e} />
          </div>
          <div className="polka-dot-wrapper" key={e.id + "-3"}>
            <PolkaDot item={e} />
          </div>
        </>
      ))}
    </div>
  );
}
