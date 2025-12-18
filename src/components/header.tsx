import { Menu } from "./menu";

export function Header() {
  const title = "ĐAN THE MOON";
  return (
    <div className="p-4 absolute left-0 flex flex-col justify-center h-full pb-8 z-100 text-accent">
      <h1 className="font-din-next-lt-pro uppercase w-min leading-none mb-4">
        {title}
      </h1>
      <Menu />
    </div>
  );
}
