import { Moon, Sun } from "lucide-react";
import { useTheme } from "../state/theme/ThemeContext";

export default function ThemeToggle({ className = "", withLabel = false }) {
  const { theme, toggle } = useTheme();

  const label = theme === "dark" ? "Light mode" : "Dark mode";

  const icon = theme === "dark" ? <Sun size={18} /> : <Moon size={18} />;

  if (withLabel) {
    return (
      <button
        type="button"
        onClick={toggle}
        className={["btn btn-outline btn-full", className].filter(Boolean).join(" ")}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        title={label}
      >
        {icon}
        <span style={{ marginLeft: 10 }}>{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={["icon-btn", className].filter(Boolean).join(" ")}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={label}
    >
      {icon}
    </button>
  );
}
