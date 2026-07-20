//? Local imports (icons,images,data to be displayed)
import {
  closeMenuDark,
  closeMenuLight,
  darkToggle,
  lightToggle,
  menuDark,
  menuLight,
} from "../assets/icons";
import { headerLogoDark, headerLogoLight } from "../assets/images";
import { navLinks } from "../constants";

//? Hooks' imports
import { useState, useEffect, useContext } from "react";
import { authContext } from "../context/authContext";

//? Main component
const Nav = () => {
  const { auth, setAuth, settype } = useContext(authContext);

  //? Dark mode state
  const [isDarkMode, setIsDarkMode] = useState(false);

  //? Check saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDarkMode(true);
    }
  }, []);

  //? Toggle dark mode
  const handleToggle = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  //? Mobile menu state
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  //? Disable scroll when menu open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
  }, [isMenuOpen]);

  //? Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("type");
    setAuth(null);
    settype(null)
    window.location.href = "/signin";
  };
  const filteredLinks = navLinks.filter((item) => {
    if (item.private && !auth) return false;
    if (item.authOnly && auth) return false;
    return true;
  });
  return (
    <header className="padding-x py-8 absolute z-20 w-full dark-bg">
      {/* Navbar */}
      <nav className="flex justify-between items-center max-container">
        <a href="/">
          <img
            src={isDarkMode ? headerLogoDark : headerLogoLight}
            alt="Logo"
            width={130}
            height={29}
          />
        </a>

        {/* Desktop Menu */}
        <ul className="flex flex-1 justify-center items-center gap-16 max-lg:hidden">
          {filteredLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="font-montserrat text-lg dark-text-p hover:dark-text hover:text-black"
              >
                {item.label}
              </a>
            </li>
          ))}

          {/* Logout */}
          {auth && (
            <li>
              <button
                onClick={handleLogout}
                className="text-red-500 font-semibold"
              >
                Logout
              </button>
            </li>
          )}
        </ul>

        {/* Dark mode toggle */}
        <button
          onClick={handleToggle}
          className="rounded-full border-2 border-slate-gray p-2"
        >
          <img
            src={isDarkMode ? lightToggle : darkToggle}
            alt="toggle"
            className="w-[25px] h-[25px]"
          />
        </button>

        {/* Mobile menu icon */}
        <div onClick={toggleMenu} className="cursor-pointer">
          <img
            className="hidden max-lg:block"
            src={isDarkMode ? menuDark : menuLight}
            alt="menu"
            width={25}
            height={25}
          />
        </div>
      </nav>

      {/* Mobile Fullscreen Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 backdrop-blur-md z-30 flex flex-col justify-center items-center">
          {/* Close button */}
          <button onClick={toggleMenu} className="absolute top-8 right-8">
            <img
              src={isDarkMode ? closeMenuDark : closeMenuLight}
              alt="close"
              width={30}
              height={30}
            />
          </button>

          <ul className="flex flex-col gap-8 text-center">
            {filteredLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={toggleMenu}
                  className="text-2xl"
                >
                  {item.label}
                </a>
              </li>
            ))}

            {/* Logout */}
            {auth && (
              <li>
                <button
                  onClick={() => {
                    toggleMenu();
                    handleLogout();
                  }}
                  className="text-2xl text-red-500"
                >
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Nav;