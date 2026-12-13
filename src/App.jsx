import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import spiderLogo from "./assets/spiderlogo.jpg";
import venomLogo from "./assets/venomlogo.jpg";
import Hero from "./components/Hero";
import { skills } from "./data";

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  const isDark = theme === "dark";

  return (
    <div className={`${theme} relative min-h-screen bg-bg text-text`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 bg-contain bg-center bg-no-repeat opacity-20 ${
          isDark ? "mix-blend-screen" : "mix-blend-multiply"
        }`}
        style={{ backgroundImage: `url(${isDark ? venomLogo : spiderLogo})` }}
      />

      <div className="relative z-10 pt-3">
        <Navbar
          theme={theme}
          onToggleTheme={() =>
            setTheme((current) => (current === "light" ? "dark" : "light"))
          }
        />
        <Hero theme={theme} />
      </div>

      <section id="skills" className="relative z-10 py-20">
        <div className="mx-auto w-[min(1080px,100%-2rem)]">
          <h2 className="mb-6 font-display text-3xl font-extrabold">Skills</h2>
          <ul className="flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-line bg-surface px-4 py-1.5 text-[0.95rem]"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export default App;
