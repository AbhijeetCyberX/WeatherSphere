import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import useLocalStorage from "./hooks/useLocalStorage";
import Home from "./pages/Home";
import Aboutpage from "./pages/Aboutpage";
import Contact from "./pages/Contact";

export default function App() {
  const [unit, setUnit] = useLocalStorage("weathersphere_unit", "C");
  const [theme, setTheme] = useLocalStorage("weathersphere_theme", "dark");

  const handleToggleUnit = () => {
    setUnit((prev) => (prev === "C" ? "F" : "C"));
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className={`app-shell theme-${theme}`}>
      <Navbar
        unit={unit}
        onToggleUnit={handleToggleUnit}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home unit={unit} />} />
          <Route path="/about" element={<Aboutpage />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  );
}