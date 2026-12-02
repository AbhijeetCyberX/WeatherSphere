export default function UnitToggle({ unit, onToggleUnit, theme, onToggleTheme }) {
  return (
    <div className="toggle-group">
      <button
        type="button"
        className="toggle-btn"
        onClick={onToggleUnit}
        aria-label="Toggle temperature unit between Celsius and Fahrenheit"
      >
        Unit: {unit === "C" ? "°C" : "°F"}
      </button>
      <button
        type="button"
        className="toggle-btn"
        onClick={onToggleTheme}
        aria-label="Toggle between Dark and Light mode"
      >
        {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
      </button>
    </div>
  );
}