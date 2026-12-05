# Weatherwise

A responsive, client-side weather app built with React, Vite, and React Router. It includes current conditions, a five-day forecast, city selection, and a Celsius/Fahrenheit preference that is saved in browser local storage.

## API

Weatherwise uses the [OpenWeatherMap Current Weather](https://openweathermap.org/current) and [5 Day / 3 Hour Forecast](https://openweathermap.org/forecast5) REST APIs. The home page loads current conditions for London on arrival and lets you choose from global cities. An OpenWeatherMap API key is required; API requests are made directly from the browser.

Create a `.env` file in the project root:

```env
VITE_OPENWEATHER_API_KEY=your_openweathermap_api_key
```

The API key is exposed to the client by design in this frontend-only app. For production use, consider routing requests through a backend proxy to avoid publishing the key.

## Local setup

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Routes

- `/` — Current weather for a selectable city
- `/about` — App overview and technology stack
- `/contact` — Accessible contact form with client-side validation feedback (demo only; messages are not sent)
- `/forecast` — Five-day forecast for a selectable city
- `/settings` — Temperature unit preference

The temperature unit is stored under `weatherwise-temperature-unit` in browser local storage as `metric` (Celsius) or `imperial` (Fahrenheit).
