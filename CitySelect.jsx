export const CITIES = [
  "London",
  "New York",
  "Tokyo",
  "Paris",
  "Sydney",
  "Nairobi",
  "Reykjavik",
  "Kathmandu",
  "Pokhara",
  "Lalitpur",
  "Biratnagar",
  "Bharatpur",
  "Nepalgunj",
];

export default function CitySelect({ city, onChange, id = "city" }) {
  return (
    <label className="city-control" htmlFor={id}>
      <span className="visually-hidden">Choose a city</span>
      <select id={id} value={city} onChange={(event) => onChange(event.target.value)}>
        {CITIES.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
      <span className="select-chevron" aria-hidden="true">⌄</span>
    </label>
  );
}
