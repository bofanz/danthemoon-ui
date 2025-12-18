import { NavLink } from "react-router";

export function Menu() {
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Pâtisserie", path: "/patisserie" },
    { name: "Dictionary", path: "/dictionary" },
    { name: "Notebook", path: "/notebook" },
  ];
  return (
    <nav className="font-din-next-lt-pro font-bold uppercase text-2xl leading-none">
      {menuItems.map((item) => (
        <NavLink to={item.path} key={item.name} className="block w-fit">
          {({ isActive }) => (
            <span className={`hover:underline ${isActive ? "underline" : ""}`}>
              {item.name}
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
