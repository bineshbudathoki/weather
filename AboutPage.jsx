const stack = [
  ["React", "Builds the interactive weather dashboard and reusable interface."],
  ["Vite", "Runs the local development server and bundles the app for production."],
  ["React Router", "Provides client-side navigation between app pages."],
  ["OpenWeatherMap REST API", "Supplies current weather and five-day forecast data."],
  ["CSS", "Styles the responsive layout, cards, and controls."],
  ["localStorage", "Remembers your temperature unit on this device."],
];

export default function AboutPage() {
  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <p className="eyebrow">ABOUT WEATHERWISE</p>
          <h1>Weather, made clearer.</h1>
          <p className="page-intro">A simple dashboard for the conditions and forecast that matter.</p>
        </div>
      </div>
      <div className="about-grid">
        {stack.map(([name, description]) => (
          <article className="about-card" key={name}>
            <h2>{name}</h2>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
