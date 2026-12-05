import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name").trim();
    const message = formData.get("message").trim();

    if (!name || !message) {
      setStatus("Please enter your name and a message.");
      return;
    }

    setStatus(`Thanks, ${name}. Your message is validated. This demo does not send messages.`);
    event.currentTarget.reset();
  }

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <p className="eyebrow">GET IN TOUCH</p>
          <h1>Contact us</h1>
          <p className="page-intro">Have a question or suggestion? Send us a note.</p>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="form-field">
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="6" required />
        </div>
        <button className="primary-link contact-submit" type="submit">Submit message</button>
        {status && <p className="form-status" role="status">{status}</p>}
      </form>
    </section>
  );
}
