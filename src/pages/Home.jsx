import { useEffect, useState } from "react";
import { CITIES } from "../utils/weatherCodes";
import { getWeatherByCoordinates } from "../services/weatherService";
import WeatherCard from "../components/WeatherCard";

export default function Home({ unit }) {
  const [selectedCityId, setSelectedCityId] = useState(CITIES[0].id);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const selectedCity =
    CITIES.find((city) => city.id === selectedCityId) || CITIES[0];

  useEffect(() => {
    const abortController = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      setError("");
      try {
        const result = await getWeatherByCoordinates(
          selectedCity.lat,
          selectedCity.lon,
          abortController.signal
        );
        setWeather(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Could not load live weather data. Please check your connection.");
        }
      } finally {
        if (!abortController.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => abortController.abort();
  }, [selectedCity]);

  return (
    <section className="page-section">
      <h1>Live Weather Dashboard</h1>
      <p className="page-lead">
        Select a global city to retrieve real-time temperature, humidity, and conditions.
      </p>

      <div className="city-selector">
        <label htmlFor="global-city-select">Select City:</label>
        <select
          id="global-city-select"
          value={selectedCityId}
          onChange={(e) => setSelectedCityId(e.target.value)}
        >
          {CITIES.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="status-box">Fetching live weather metrics...</p>}
      {error && (
        <p className="status-box error-box" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && (
        <WeatherCard
          cityName={selectedCity.name}
          weather={weather}
          unit={unit}
        />
      )}
    </section>
  );
}