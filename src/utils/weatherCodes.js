export const CITIES = [
  { id: "kathmandu", name: "Kathmandu, Nepal", lat: 27.7172, lon: 85.324 },
  { id: "new-delhi", name: "New Delhi, India", lat: 28.6139, lon: 77.209 },
  { id: "los-angeles", name: "Los Angeles, USA", lat: 34.0522, lon: -118.2437 },
  { id: "new-york", name: "New York, USA", lat: 40.7128, lon: -74.006 },
  { id: "london", name: "London, UK", lat: 51.5074, lon: -0.1278 },
  { id: "tokyo", name: "Tokyo, Japan", lat: 35.6762, lon: 139.6503 },
  { id: "sydney", name: "Sydney, Australia", lat: -33.8688, lon: 151.2093 },
  { id: "paris", name: "Paris, France", lat: 48.8566, lon: 2.3522 },
  { id: "berlin", name: "Berlin, Germany", lat: 52.52, lon: 13.405 },
  { id: "toronto", name: "Toronto, Canada", lat: 43.6532, lon: -79.3832 },
  { id: "dubai", name: "Dubai, UAE", lat: 25.2048, lon: 55.2708 },
  { id: "singapore", name: "Singapore, Singapore", lat: 1.3521, lon: 103.8198 },
  { id: "seoul", name: "Seoul, South Korea", lat: 37.5665, lon: 126.978 },
  { id: "sao-paulo", name: "São Paulo, Brazil", lat: -23.5505, lon: -46.6333 },
  { id: "cairo", name: "Cairo, Egypt", lat: 30.0444, lon: 31.2357 }
];
export function getWeatherDetails(code) {
  const map = {
    0: { label: "Clear Sky", icon: "☀️" },
    1: { label: "Mainly Clear", icon: "🌤️" },
    2: { label: "Partly Cloudy", icon: "⛅" },
    3: { label: "Overcast", icon: "☁️" },
    45: { label: "Fog", icon: "🌫️" },
    48: { label: "Rime Fog", icon: "🌫️" },
    51: { label: "Light Drizzle", icon: "🌦️" },
    53: { label: "Moderate Drizzle", icon: "🌦️" },
    55: { label: "Dense Drizzle", icon: "🌧️" },
    61: { label: "Slight Rain", icon: "🌧️" },
    63: { label: "Moderate Rain", icon: "🌧️" },
    65: { label: "Heavy Rain", icon: "⛈️" },
    71: { label: "Slight Snow", icon: "❄️" },
    73: { label: "Moderate Snow", icon: "❄️" },
    75: { label: "Heavy Snow", icon: "❄️" },
    80: { label: "Rain Showers", icon: "🌦️" },
    81: { label: "Moderate Showers", icon: "🌧️" },
    82: { label: "Violent Showers", icon: "⛈️" },
    95: { label: "Thunderstorm", icon: "⛈️" }
  };

  return map[code] || { label: "Variable Conditions", icon: "🌡️" };
}

export function formatTemperature(tempC, unit) {
  if (typeof tempC !== "number" || Number.isNaN(tempC)) return "--";
  if (unit === "F") {
    return `${((tempC * 9) / 5 + 32).toFixed(1)} °F`;
  }
  return `${tempC.toFixed(1)} °C`;
}