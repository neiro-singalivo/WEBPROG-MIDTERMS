import { useState } from "react";
import Spiderlogos from "./Spiderlogos";

const links = [
  { id: 1, label: "About", href: "#about" },
  { id: 2, label: "Projects", href: "#projects" },
  { id: 3, label: "Contact", href: "#contact" },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const btn =
    "rounded-lg border border-line bg-surface px-3 py-1.5 cursor-pointer";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-[min(1080px,100%-2rem)] items-center justify-between">
        <a
          href="#home"
          className="redaction-bold flex items-center gap-2 text-3xl whitespace-nowrap"
        >
          <Spiderlogos theme={theme} className="h-9 w-auto" />
          Neiro
        </a>

        <ul
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-16 flex-col items-start gap-4 border-b border-line bg-bg p-5 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="inline-block border-2 border-text px-5 py-2.5 font-medium text-text no-underline transition-colors duration-200 hover:bg-text hover:text-bg"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <button
              onClick={onToggleTheme}
              className={btn}
              aria-label="Toggle dark mode"
            >
              {theme === "dark" ? "Light" : "Dark"}
            </button>
          </li>
        </ul>

        <button
          onClick={() => setOpen(!open)}
          className={`${btn} md:hidden`}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          Menu
        </button>
      </div>
    </header>
  );
}
