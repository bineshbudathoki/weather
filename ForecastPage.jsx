import { useEffect, useMemo, useState } from "react";
import { ErrorState, LoadingState } from "../components/AsyncState.jsx";
import CitySelect from "../components/CitySelect.jsx";
import { usePreferences } from "../context/PreferencesContext.jsx";
import { fetchForecast } from "../services/weatherService.js";

function getDailyForecast(items) {
  const byDay = new Map();
  for (const item of items) {
    const date = item.dt_txt.slice(0, 10);
    if (!byDay.has(date) || item.dt_txt.includes("12:00:00")) {
      byDay.set(date, item);
    }
  }
  return [...byDay.values()].slice(0, 5);
}

function formatDay(timestamp, index) {
  if (index === 0) return "Today";
  return new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(new Date(timestamp * 1000));
}

export default function ForecastPage() {
  const [city, setCity] = useState("London");
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const { unit } = usePreferences();

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    fetchForecast(city, unit, controller.signal)
      .then(setForecast)
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setError(requestError.message);
          setForecast(null);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [city, unit]);

  const days = useMemo(() => forecast ? getDailyForecast(forecast.list) : [], [forecast]);
  const symbol = unit === "imperial" ? "°F" : "°C";

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PLAN AHEAD</p>
          <h1>Five-day forecast</h1>
          <p className="page-intro">A little look at the days ahead.</p>
        </div>
        <CitySelect id="forecast-city" city={city} onChange={setCity} />
      </div>
      {loading && <LoadingState label="Loading forecast…" />}
      {!loading && error && <ErrorState message={error} />}
      {!loading && forecast && (
        <div className="forecast-grid" aria-label={`Five-day forecast for ${forecast.city.name}`}>
          {days.map((day, index) => (
            <article className="forecast-card" key={day.dt_txt}>
              <p className="forecast-day">{formatDay(day.dt, index)}</p>
              <span className="forecast-icon" aria-hidden="true">
                {day.weather?.[0]?.main?.toLowerCase().includes("rain") ? "🌧" : day.weather?.[0]?.main?.toLowerCase().includes("cloud") ? "☁" : "☀"}
              </span>
              <p className="forecast-condition">{day.weather?.[0]?.description}</p>
              <strong>{Math.round(day.main.temp)}{symbol}</strong>
              <span className="forecast-humidity">Humidity {day.main.humidity}%</span>
            </article>
          ))}
        </div>
      )}
      <p className="data-note">Forecast data provided by OpenWeatherMap.</p>
    </section>
  );
}
