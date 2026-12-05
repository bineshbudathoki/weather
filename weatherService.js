const API_BASE_URL = "https://api.openweathermap.org/data/2.5";

async function requestWeather(path, city, unit, signal) {
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (!apiKey) {
    throw new Error("Weather API key is missing. Add VITE_OPENWEATHER_API_KEY to your .env file.");
  }

  const params = new URLSearchParams({
    q: city,
    appid: apiKey,
    units: unit,
  });
  const response = await fetch(`${API_BASE_URL}/${path}?${params}`, { signal });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || `Weather request failed (${response.status}).`);
  }

  return data;
}

export function fetchCurrentWeather(city, unit, signal) {
  return requestWeather("weather", city, unit, signal);
}

export function fetchForecast(city, unit, signal) {
  return requestWeather("forecast", city, unit, signal);
}
