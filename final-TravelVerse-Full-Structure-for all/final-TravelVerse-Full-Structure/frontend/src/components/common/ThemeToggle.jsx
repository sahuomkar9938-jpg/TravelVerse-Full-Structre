import useTheme from "../../hooks/useTheme";

function ThemeToggle() {
  const {
    darkMode,
    toggleTheme,
  } = useTheme();

  return (
    <button
      className="theme-btn"
      onClick={toggleTheme}
    >
      {darkMode ? "☀️" : "🌙"}
    </button>
  );
}

export default ThemeToggle;