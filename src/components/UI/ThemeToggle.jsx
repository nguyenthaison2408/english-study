import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
export default function ThemeToggle({ compact = false }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      aria-label="Dark mode"
      title={
        theme === "dark"
          ? "Chuyển sang giao diện sáng"
          : "Chuyển sang giao diện tối"
      }
      className={"theme-toggle " + (compact ? "is-compact" : "")}
      onClick={toggleTheme}
    >
      {theme === "dark" ? <Moon size={18} /> : <Sun size={18} />}
      <span>{theme === "dark" ? "Chế độ tối" : "Chế độ sáng"}</span>
      <i aria-hidden="true" />
    </button>
  );
}
