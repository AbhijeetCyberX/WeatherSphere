import { useState } from "react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [sent, setSent] = useState(false);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section className="page-section surface-card">
      <h1>Contact Us</h1>
      <p className="page-lead">
        Reach out with feedback, bug reports, or questions about the application.
      </p>

      {sent && (
        <div className="status-box success-box" role="status">
          Your message has been submitted.
        </div>
      )}

      <form onSubmit={handleFormSubmit} className="contact-form">
        <div className="field-group">
          <label htmlFor="name-input">Name</label>
          <input
            id="name-input"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            value={formState.name}
            onChange={handleFieldChange}
          />
        </div>

        <div className="field-group">
          <label htmlFor="email-input">Email</label>
          <input
            id="email-input"
            name="email"
            type="email"
            required
            placeholder="your.email@example.com"
            value={formState.email}
            onChange={handleFieldChange}
          />
        </div>

        <div className="field-group">
          <label htmlFor="message-textarea">Message</label>
          <textarea
            id="message-textarea"
            name="message"
            rows="5"
            required
            placeholder="Enter your message..."
            value={formState.message}
            onChange={handleFieldChange}
          />
        </div>

        <button type="submit" className="primary-btn">
          Submit Message
        </button>
      </form>
    </section>
  );
}