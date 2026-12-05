function weatherIcon(condition = "") {
  const normalized = condition.toLowerCase();
  if (normalized.includes("rain") || normalized.includes("drizzle")) return "🌧";
  if (normalized.includes("snow")) return "❄";
  if (normalized.includes("thunder")) return "⛈";
  if (normalized.includes("cloud")) return "☁";
  if (normalized.includes("mist") || normalized.includes("fog")) return "🌫";
  return "☀";
}

export default function WeatherCard({ weather, unit }) {
  const condition = weather.weather?.[0]?.description ?? "Conditions unavailable";
  const imperial = unit === "imperial";
  const symbol = imperial ? "°F" : "°C";
  return (
    <section className="weather-card" aria-label={`Current weather in ${weather.name}`}>
      <div className="weather-card-top">
        <div>
          <p className="eyebrow">CURRENT WEATHER</p>
          <h2>{weather.name}{weather.sys?.country ? `, ${weather.sys.country}` : ""}</h2>
        </div>
        <span className="weather-icon" role="img" aria-label={condition}>{weatherIcon(condition)}</span>
      </div>
      <div className="temperature-row">
        <span className="temperature">{Math.round(weather.main.temp)}<sup>{symbol}</sup></span>
        <p className="condition">{condition}</p>
      </div>
      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-icon" aria-hidden="true">💧</span>
          <span className="detail-label">Humidity</span>
          <strong>{weather.main.humidity}%</strong>
        </div>
        <div className="detail-item">
          <span className="detail-icon" aria-hidden="true">🌬</span>
          <span className="detail-label">Wind speed</span>
          <strong>{Math.round(weather.wind.speed)} {imperial ? "mph" : "m/s"}</strong>
        </div>
        <div className="detail-item">
          <span className="detail-icon" aria-hidden="true">🤚</span>
          <span className="detail-label">Feels like</span>
          <strong>{Math.round(weather.main.feels_like)}{symbol}</strong>
        </div>
      </div>
    </section>
  );
}
