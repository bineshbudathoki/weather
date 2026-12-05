import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="page-section not-found">
      <p className="eyebrow">404 · LOST IN THE CLOUDS</p>
      <h1>That page isn’t in the forecast.</h1>
      <Link className="primary-link" to="/">Back to today’s weather</Link>
    </section>
  );
}
