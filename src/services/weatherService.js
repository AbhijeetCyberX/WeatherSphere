export async function getWeatherByCoordinates(lat, lon, signal) {
  const endpoint = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
    lat
  )}&longitude=${encodeURIComponent(
    lon
  )}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;

  const response = await fetch(endpoint, { signal });
  if (!response.ok) {
    throw new Error(`Failed to fetch weather (${response.status})`);
  }

  const data = await response.json();
  const current = data?.current || {};

  return {
    temperatureC:
      typeof current.temperature_2m === "number" ? current.temperature_2m : null,
    humidity:
      typeof current.relative_humidity_2m === "number"
        ? current.relative_humidity_2m
        : null,
    weatherCode:
      typeof current.weather_code === "number" ? current.weather_code : 0,
    windSpeed:
      typeof current.wind_speed_10m === "number" ? current.wind_speed_10m : null
  };
}