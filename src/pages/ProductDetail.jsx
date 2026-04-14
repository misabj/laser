import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  FaChevronLeft,
  FaChevronRight,
  FaArrowLeft,
  FaCheckCircle,
} from "react-icons/fa";
import products from "../data/products";
import "./ProductDetail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <main className="product-page">
        <div className="container text-center" style={{ paddingTop: "160px" }}>
          <h1>Proizvod nije pronaden</h1>
          <Link
            to="/proizvodi"
            className="btn btn-primary"
            style={{ marginTop: "24px" }}
          >
            Nazad na proizvode
          </Link>
        </div>
      </main>
    );
  }

  const nextImage = () =>
    setCurrentImage((prev) => (prev + 1) % product.images.length);
  const prevImage = () =>
    setCurrentImage(
      (prev) => (prev - 1 + product.images.length) % product.images.length,
    );

  return (
    <main className="product-page">
      <div className="container">
        <Link to="/proizvodi" className="back-link">
          <FaArrowLeft /> Svi proizvodi
        </Link>

        <div className="product-top">
          {/* Image Gallery */}
          <div className="gallery">
            <div className="gallery-main">
              <button
                className="gallery-nav gallery-prev"
                onClick={prevImage}
                aria-label="Previous image"
              >
                <FaChevronLeft />
              </button>
              <img
                src={product.images[currentImage]}
                alt={`${product.name} - slika ${currentImage + 1}`}
                className="gallery-image"
              />
              <button
                className="gallery-nav gallery-next"
                onClick={nextImage}
                aria-label="Next image"
              >
                <FaChevronRight />
              </button>
              <div className="gallery-counter">
                {currentImage + 1} / {product.images.length}
              </div>
            </div>
            <div className="gallery-thumbs">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={`gallery-thumb ${i === currentImage ? "active" : ""}`}
                  onClick={() => setCurrentImage(i)}
                >
                  <img src={img} alt={`Thumbnail ${i + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info">
            <span className="product-cat">{product.category}</span>
            <h1 className="product-title">{product.name}</h1>
            <p className="product-tagline">{product.tagline}</p>
            <p className="product-desc">{product.description}</p>
            <p className="product-intro">{product.intro}</p>

            {/* Specs Table */}
            <div className="specs-table">
              <h3>Specifikacije</h3>
              <div className="specs-grid">
                {product.specs.map((spec, i) => (
                  <div className="spec-row" key={i}>
                    <span className="spec-label">{spec.label}</span>
                    <span className="spec-value">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <Link to="/kontakt" className="btn btn-primary product-cta">
              Kontaktirajte nas za ponudu
            </Link>
          </div>
        </div>

        {/* Product Sections */}
        <div className="product-sections">
          {product.sections.map((section, i) => (
            <div className="product-section" key={i}>
              <div className="section-icon-title">
                <h2>{section.title}</h2>
              </div>
              {section.content && (
                <p className="section-content">{section.content}</p>
              )}

              <div className="section-features">
                {section.features.map((f, j) => (
                  <div className="feature-item" key={j}>
                    <FaCheckCircle className="feature-check" />
                    <div>
                      <strong>{f.label}</strong>
                      <span> — {f.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              {section.highlights && (
                <div className="section-highlights">
                  {section.highlights.map((h, j) => (
                    <div className="highlight-item" key={j}>
                      <FaCheckCircle className="feature-check" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}

              {section.note && (
                <div className="section-note">
                  {section.note}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="product-bottom-cta">
          <h2>
            Želite da uvedete{" "}
            <span className="gradient-text">{product.shortName}</span> u svoj
            salon?
          </h2>
          <p>Kontaktirajte nas i postanite deo najjače estetske priče.</p>
          <Link to="/kontakt" className="btn btn-primary">
            Kontaktirajte nas
          </Link>
        </div>
      </div>
    </main>
  );
}
