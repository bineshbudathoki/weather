import { usePreferences } from "../context/PreferencesContext.jsx";

export default function SettingsPage() {
  const { unit, setUnit } = usePreferences();

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <p className="eyebrow">MAKE IT YOURS</p>
          <h1>Preferences</h1>
          <p className="page-intro">Choose how your weather is shown.</p>
        </div>
      </div>
      <div className="settings-card">
        <div>
          <h2>Temperature unit</h2>
          <p>Choose Celsius or Fahrenheit for weather across the app.</p>
        </div>
        <div className="unit-toggle" role="group" aria-label="Temperature unit">
          <button type="button" className={unit === "metric" ? "selected" : ""} aria-pressed={unit === "metric"} onClick={() => setUnit("metric")}>
            Celsius <span>°C</span>
          </button>
          <button type="button" className={unit === "imperial" ? "selected" : ""} aria-pressed={unit === "imperial"} onClick={() => setUnit("imperial")}>
            Fahrenheit <span>°F</span>
          </button>
        </div>
      </div>
      <p className="settings-note">Your preference is saved on this device and will be remembered next time you visit.</p>
    </section>
  );
}
