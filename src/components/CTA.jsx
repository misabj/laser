import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "./CTA.css";

export default function CTA() {
  return (
    <section className="section cta-section">
      <div className="container text-center">
        <div className="cta-box">
          <div className="cta-glow"></div>
          <h2 className="section-title">
            Želite najnoviji laser{" "}
            <span className="gradient-text">u svom salonu?</span>
          </h2>
          <p className="section-subtitle">
            Kontaktirajte nas i postanite deo najjače estetske priče. Besplatna
            konsultacija i ponuda.
          </p>
          <Link to="/kontakt" className="btn btn-primary cta-btn">
            Kontaktiraj nas <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
