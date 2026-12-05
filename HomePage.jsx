import { useEffect, useState } from "react";
import { ErrorState, LoadingState } from "../components/AsyncState.jsx";
import CitySelect from "../components/CitySelect.jsx";
import WeatherCard from "../components/WeatherCard.jsx";
import { usePreferences } from "../context/PreferencesContext.jsx";
import { fetchCurrentWeather } from "../services/weatherService.js";

export default function HomePage() {
  const [city, setCity] = useState("London");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const { unit } = usePreferences();

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    fetchCurrentWeather(city, unit, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setWeather(data);
      })
      .catch((requestError) => {
        if (!controller.signal.aborted && requestError.name !== "AbortError") {
          setError(requestError.message);
          setWeather(null);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [city, unit]);

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR WEATHER, AT A GLANCE</p>
          <h1>Good day, sunshine.</h1>
          <p className="page-intro">Here’s what’s happening outside.</p>
        </div>
        <CitySelect city={city} onChange={setCity} />
      </div>
      {loading && <LoadingState />}
      {!loading && error && <ErrorState message={error} />}
      {!loading && weather && <WeatherCard weather={weather} unit={unit} />}
      <p className="data-note">Live conditions provided by OpenWeatherMap.</p>
    </section>
  );
}
