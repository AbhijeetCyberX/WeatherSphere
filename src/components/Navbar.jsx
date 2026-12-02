import { NavLink } from "react-router-dom";
import UnitToggle from "./UnitToggle";

export default function Navbar({ unit, onToggleUnit, theme, onToggleTheme }) {
  return (
    <header className="navbar">
      <div className="brand">WeatherSphere</div>

      <nav className="nav-links" aria-label="Primary Navigation">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Contact
        </NavLink>
      </nav>

      <UnitToggle
        unit={unit}
        onToggleUnit={onToggleUnit}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />
    </header>
  );
}