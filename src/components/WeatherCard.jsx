import { formatTemperature, getWeatherDetails } from "../utils/weatherCodes";

export default function WeatherCard({ cityName, weather, unit }) {
  if (!weather) return null;

  const details = getWeatherDetails(weather.weatherCode);

  return (
    <article className="weather-card" aria-live="polite">
      <div className="weather-top">
        <div>
          <h2>{cityName}</h2>
          <p className="condition-text">{details.label}</p>
        </div>
        <span className="weather-emoji" role="img" aria-label={details.label}>
          {details.icon}
        </span>
      </div>

      <div className="temp-readout">
        {formatTemperature(weather.temperatureC, unit)}
      </div>

      <div className="metrics-grid">
        <div className="metric-item">
          <span className="metric-label">Humidity</span>
          <strong className="metric-value">
            {weather.humidity !== null ? `${weather.humidity}%` : "--"}
          </strong>
        </div>
        <div className="metric-item">
          <span className="metric-label">Wind Speed</span>
          <strong className="metric-value">
            {weather.windSpeed !== null ? `${weather.windSpeed} km/h` : "--"}
          </strong>
        </div>
      </div>
    </article>
  );
}