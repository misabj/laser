import { useState } from "react";
import { FaPhone, FaEnvelope, FaInstagram } from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="container text-center">
          <span className="section-label">KONTAKT</span>
          <h1 className="section-title">
            Javite nam <span className="gradient-text">se</span>
          </h1>
          <p className="section-subtitle">
            Zainteresovani ste za naše aparate? Pošaljite upit ili nas
            kontaktirajte direktno.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-wrap">
              {submitted ? (
                <div className="form-success">
                  <div className="success-icon">✓</div>
                  <h3>Poruka poslata!</h3>
                  <p>Hvala vam na poruci. Javićemo vam se u najkraćem roku.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name">Ime i prezime</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Vaše ime"
                      required
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="vas@email.com"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Telefon</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+381..."
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Poruka</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Koji aparat vas zanima ili koje pitanje imate..."
                      rows="5"
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary form-submit">
                    Pošalji poruku
                  </button>
                </form>
              )}
            </div>

            <div className="contact-info">
              <div className="info-card">
                <div className="info-icon">
                  <FaPhone />
                </div>
                <div>
                  <h4>Telefon</h4>
                  <a href="tel:+38164001511" className="info-link">
                    +381 64 001 51 13
                  </a>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">
                  <FaEnvelope />
                </div>
                <div>
                  <h4>Email</h4>
                  <a
                    href="mailto:Aleksandarpaunovic77@gmail.com"
                    className="info-link"
                  >
                    Aleksandarpaunovic77@gmail.com
                  </a>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">
                  <FaInstagram />
                </div>
                <div>
                  <h4>Instagram</h4>
                  <a
                    href="https://instagram.com/Mondo33_laseri"
                    target="_blank"
                    rel="noreferrer"
                    className="info-link"
                  >
                    @Mondo33_laseri
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
