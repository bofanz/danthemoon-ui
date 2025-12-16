import { NavLink } from "react-router";

export function Menu() {
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Pâtisserie", path: "/patisserie" },
    { name: "Dictionary", path: "/dictionary" },
    { name: "Notebook", path: "/notebook" },
  ];
  return (
    <nav className="font-din-next-lt-pro font-bold font-stretch-condensed uppercase text-2xl leading-none">
      {menuItems.map((item) => (
        <NavLink
          to={item.path}
          key={item.name}
          className="block hover:underline"
        >
          {item.name}
        </NavLink>
      ))}
    </nav>
  );
}
