import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <video className="hero-video" autoPlay loop muted playsInline>
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-video-overlay"></div>
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>
        <div className="hero-grid-overlay"></div>
      </div>

      <div className="container hero-content">
        <div className="hero-badge">⚡ Profesionalna estetska oprema</div>

        <h1 className="hero-title">
          Tehnologija koja
          <br />
          <span className="gradient-text">menja igru</span>
        </h1>

        <p className="hero-subtitle">
          Najnoviji laserski aparati za epilaciju, podmlađivanje i estetske
          tretmane. Opremite svoj salon vrhunskom tehnologijom.
        </p>

        <div className="hero-buttons">
          <Link to="/proizvodi" className="btn btn-primary">
            Pogledaj proizvode <FaArrowRight />
          </Link>
          <Link to="/o-nama" className="btn btn-outline">
            Naša priča
          </Link>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="stat-number">200+</span>
            <span className="stat-label">Salona</span>
          </div>
          <div className="stat-divider"></div>
          <div className="hero-stat">
            <span className="stat-number">16</span>
            <span className="stat-label">Aparata</span>
          </div>
          <div className="stat-divider"></div>
          <div className="hero-stat">
            <span className="stat-number">4D</span>
            <span className="stat-label">Tehnologija</span>
          </div>
        </div>
      </div>
    </section>
  );
}
