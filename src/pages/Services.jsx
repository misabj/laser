import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import products from "../data/products";
import "./Services.css";

export default function Services() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="container text-center">
          <span className="section-label">KOMPLETNA PONUDA</span>
          <h1 className="section-title">
            Svi naši <span className="gradient-text">proizvodi</span>
          </h1>
          <p className="section-subtitle">
            Profesionalni laserski aparati za estetske salone — pronađite
            savršen aparat za vaše potrebe.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="products-grid">
            {products.map((product) => (
              <Link
                to={`/proizvod/${product.id}`}
                className="product-card"
                key={product.id}
              >
                <div className="product-card-image">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>
                <div className="product-card-body">
                  <div className="product-card-header">
                    <h3>{product.shortName}</h3>
                    <span className="product-card-price">{product.price}</span>
                  </div>
                  <p className="product-card-desc">{product.tagline}</p>
                  <span className="product-card-btn">
                    <FaArrowRight /> Saznaj više
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
