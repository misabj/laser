import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaInstagram,
} from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src="/logo.png" alt="Mondo 33" className="footer-logo-img" />
              MONDO 33
            </Link>
            <p className="footer-desc">
              Profesionalna estetska oprema — laserski aparati za epilaciju,
              podmlađivanje i tretmane kože. Opremite svoj salon najboljom
              tehnologijom.
            </p>
            <div className="footer-socials">
              <a
                href="https://instagram.com/Mondo33_laseri"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="social-link"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>NAVIGACIJA</h4>
            <ul>
              <li>
                <Link to="/">Početna</Link>
              </li>
              <li>
                <Link to="/proizvodi">Proizvodi</Link>
              </li>
              <li>
                <Link to="/o-nama">O nama</Link>
              </li>
              <li>
                <Link to="/kontakt">Kontakt</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>LOKACIJA</h4>
            <div className="footer-map">
              <iframe
                title="Mondo 33 lokacija"
                src="https://maps.google.com/maps?q=Paunova+24,+Beograd&output=embed&z=16"
                width="100%"
                height="180"
                style={{ border: 0, borderRadius: "8px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="footer-col">
            <h4>KONTAKT</h4>
            <ul className="contact-list">
              <li>
                <FaMapMarkerAlt className="contact-icon" /> Paunova 24, Beograd
              </li>
              <li>
                <FaPhone className="contact-icon" />
                <a href="tel:+38164001511" className="footer-contact-link">
                  +381 64 001 51 13
                </a>
              </li>
              <li>
                <FaEnvelope className="contact-icon" />
                <a
                  href="mailto:Aleksandarpaunovic77@gmail.com"
                  className="footer-contact-link"
                >
                  Aleksandarpaunovic77@gmail.com
                </a>
              </li>
              <li>
                <FaInstagram className="contact-icon" />
                <a
                  href="https://instagram.com/Mondo33_laseri"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-contact-link"
                >
                  @Mondo33_laseri
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Mondo 33. Sva prava zadržana.</p>
          <p className="footer-made">
            Made by{" "}
            <a
              href="https://pcn.rs"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-made-link"
            >
              pcn
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
