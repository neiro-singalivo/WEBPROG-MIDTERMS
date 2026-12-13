import { useState } from "react";
import Spiderlogos from "./Spiderlogos";

const links = [
  { id: 1, label: "About", href: "#home" },
  { id: 2, label: "Skills", href: "#skills" },
  { id: 3, label: "Projects", href: "#projects" },
  { id: 4, label: "Contact", href: "#contact" },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const iconBtn =
    "grid h-10 w-10 place-items-center rounded-full border border-nav-fg/30 bg-nav-fg/15 text-nav-fg cursor-pointer transition-colors duration-200 hover:bg-nav-fg hover:text-nav";

  return (
    <header className="sticky top-3 z-50 mx-auto w-[min(1080px,100%-1.5rem)] rounded-2xl border border-nav-fg/20 bg-nav text-nav-fg shadow-lg backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-4">
        <a
          href="#home"
          className="redaction-bold flex items-center gap-2 text-3xl whitespace-nowrap"
        >
          <span
            className={`grid h-10 w-10 place-items-center rounded-full ${
              theme === "dark" ? "bg-black" : "bg-white"
            }`}
          >
            <Spiderlogos theme={theme} className="h-7 w-auto" />
          </span>
          <span className="goodtimes ml-5">Neiro</span>
        </a>

        <div className="flex items-center gap-2">
          <ul
            className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full mt-2 flex-col gap-1 rounded-2xl border border-nav-fg/20 bg-nav p-3 shadow-lg backdrop-blur-md md:static md:mt-0 md:flex md:flex-row md:items-center md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
          >
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="relative block px-3 py-2 font-medium text-nav-fg/80 no-underline transition-colors duration-200 hover:text-nav-fg after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-nav-accent after:transition-transform after:duration-200 hover:after:scale-x-100"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={onToggleTheme}
            className={iconBtn}
            aria-label="Toggle dark mode"
          >
            <i
              className={
                theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon"
              }
            ></i>
          </button>

          <button
            onClick={() => setOpen(!open)}
            className={`${iconBtn} md:hidden`}
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
          </button>
        </div>
      </div>
    </header>
  );
}
