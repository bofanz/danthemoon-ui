import {
  NavLink,
  useLocation,
  useSearchParams,
  type URLSearchParamsInit,
} from "react-router";
import { APP_TITLE } from "../constants";
import type { RefObject } from "react";

export function Header({
  pageTitle,
  pageOptions,
  pageSearchOptions,
  showCurrent,
  showBack,
  showNav,
}: {
  showCurrent?: boolean;
  showBack?: boolean;
  showNav?: boolean;
  pageTitle?: string;
  pageOptions?: { label: string; to: string }[];
  pageSearchOptions?: { label: string; searchParams: URLSearchParamsInit }[];
}) {
  const location = useLocation();
  const navItems = [
    { label: "Welcome", to: "/" },
    { label: "Home", to: "/home" },
    { label: "About", to: "/about" },
  ];
  const [, setSearchParams] = useSearchParams();

  return (
    <div className="p-4 fixed top-0 bottom-0 left-0 flex flex-col justify-between h-full z-100 text-accent max-w-[160px]">
      <div>
        {showCurrent ? (
          <span className="uppercase leading-none block cursor-pointer font-stretch-condensed hover:underline">
            {navItems.find((pMI) => pMI.to === location.pathname)?.label}
          </span>
        ) : showBack ? (
          <NavLink
            to=".."
            className="block w-fit uppercase leading-none font-stretch-condensed hover:underline"
          >
            <span className="uppercase leading-none block cursor-pointer font-stretch-condensed hover:underline">
              Back
            </span>
          </NavLink>
        ) : null}
      </div>

      <div className="flex flex-col mb-8">
        {pageTitle ? (
          <h2>{pageTitle}</h2>
        ) : (
          <h1 className="font-din-next-lt-pro uppercase w-min leading-none mb-4">
            {APP_TITLE}
          </h1>
        )}
        {pageOptions && (
          <nav className="font-din-next-lt-pro font-stretch-condensed uppercase text-2xl leading-none">
            {pageOptions.map((opt) => (
              <NavLink to={opt.to} key={opt.label} className="block w-fit">
                <span className={`hover:underline`}>{opt.label}</span>
              </NavLink>
            ))}
          </nav>
        )}
        {pageSearchOptions && (
          <div className="">
            {pageSearchOptions.map((opt) => (
              <button
                className="font-din-next-lt-pro font-stretch-condensed uppercase text-2xl leading-none block w-fit uppercase hover:underline cursor-pointer"
                key={opt.label}
                onClick={() => setSearchParams(opt.searchParams)}
              >
                <span className={`hover:underline`}>{opt.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <div>
        {showNav && (
          <nav>
            {navItems
              .filter((pMI) => pMI.to !== location.pathname)
              .map((item) => (
                <NavLink
                  to={item.to}
                  className="block w-fit uppercase leading-none font-stretch-condensed hover:underline"
                  key={item.label}
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}
          </nav>
        )}
      </div>
    </div>
  );
}
