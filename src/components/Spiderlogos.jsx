import spiderIcon from "../assets/Spidermanicon.jpg";
import venomIcon from "../assets/venomicon.jpg";

export default function Spiderlogos({ theme, className = "" }) {
  const isDark = theme === "dark";

  return (
    <img
      src={isDark ? venomIcon : spiderIcon}
      alt={isDark ? "Venom icon" : "Spider-Man icon"}
      className={`${isDark ? "mix-blend-screen" : "mix-blend-multiply"} ${className}`}
    />
  );
}
