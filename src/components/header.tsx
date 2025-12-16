import { Menu } from "./menu";

export function Header() {
  return (
    <div className="p-4 absolute left-0 flex flex-col justify-center h-full pb-8 z-100">
      <h1 className="font-din-next-lt-pro font-bold font-stretch-condensed uppercase w-min leading-none mb-4">
        ĐAN THE MOON
      </h1>
      <Menu />
    </div>
  );
}
