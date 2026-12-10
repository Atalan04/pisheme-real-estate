import { useState,useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import home from "../../assets/icons/home.png";
import sun from "../../assets/icons/sun.png";
import dark from "../../assets/icons/dark.png";
import menu from "../../assets/icons/menu.png";
import { toggleTheme } from "../../features/theme/themeSlice";
import { useAppDispatch } from "../../hooks/reduxhooks";
import { useAppSelector } from "../../hooks/reduxhooks";
function Header() {
  // const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const dispatch = useAppDispatch();
  const isDarkMode = useAppSelector((state) => state.theme.value);

  const toggleThemeMode = () => {
    dispatch(toggleTheme());
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
  if (isDarkMode) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}, [isDarkMode]);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Properties", path: "/properties" },
    { name: "Compare", path: "/compare" },
    { name: "Favorites", path: "/favorites" },
  ];

  return (
    <header className="relative z-50 flex h-24 w-full items-center justify-center bg-rose-900 text-white shadow-lg">
      <div className="relative mx-auto flex h-full w-[90%] max-w-7xl items-center justify-between px-2 sm:w-[85%] lg:max-xl:w-[80%] xl:w-full">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3 text-2xl font-bold tracking-wide transition hover:opacity-90"
        >
          <img src={home} alt="Home" className="h-8 w-8 object-contain" />
          <span>PishEstate</span>
        </Link>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 xl:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `text-lg font-medium transition-colors duration-200 ${
                      isActive
                        ? "font-semibold text-orange-500"
                        : "text-white hover:text-orange-500"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="flex items-center justify-center rounded-xl border border-orange-500/40 bg-rose-800/80 p-2.5 transition hover:border-orange-500 active:scale-95 xl:hidden"
          >
            <img
              src={menu}
              alt=""
              className={`h-6 w-6 object-contain brightness-0 invert transition-transform duration-200 ${
                isMenuOpen ? "rotate-90" : ""
              }`}
            />
          </button>

          <Link
            to="/contact"
            onClick={closeMenu}
            className="inline-flex h-11 min-w-30 items-center justify-center rounded-xl bg-orange-500 px-5 text-sm font-medium text-white shadow-md shadow-orange-500/20 transition-all duration-200 hover:bg-orange-600 active:scale-95 sm:h-12 sm:min-w-35 sm:px-6 sm:text-base"
          >
            Contact us
          </Link>

          <button
            type="button"
            onClick={toggleThemeMode}
            aria-label="Toggle theme"
            className="flex items-center justify-center rounded-xl border border-orange-500/40 bg-rose-800/80 p-2.5 transition-all duration-300 hover:scale-105 hover:border-orange-500 active:scale-95"
          >
            <img
              src={isDarkMode ? dark : sun}
              alt=""
              className="h-6 w-6 object-contain brightness-0 invert transition-transform duration-300"
            />
          </button>
        </div>
      </div>

      {/* Mobile Panel */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`absolute left-0 top-full w-full overflow-hidden bg-rose-900 shadow-lg transition-all duration-300 xl:hidden ${
          isMenuOpen
            ? "visible max-h-80 border-t border-rose-800 opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <ul className="mx-auto flex w-[90%] max-w-7xl flex-col py-3 sm:w-[85%] lg:max-xl:w-[80%]">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-3 font-medium transition-colors ${
                    isActive
                      ? "bg-rose-800 text-orange-400"
                      : "text-white hover:bg-rose-800 hover:text-orange-400"
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
