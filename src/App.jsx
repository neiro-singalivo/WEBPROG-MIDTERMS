import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import spiderLogo from "./assets/spiderlogo.jpg";
import venomLogo from "./assets/venomlogo.jpg";
import Hero from "./components/Hero";
import Projects from "./components/projects";
import Skills from "./components/skills";
import Contact from "./components/contact";
import { categories, projects, skillGroups, socials } from "./data";
import Footer from "./components/Footer";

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

      <Skills skillGroups={skillGroups} />
      <Projects projects={projects} categories={categories} theme={theme} />

      <Contact socials={socials} />
      <Footer />
    </div>
  );
}

export default App;
