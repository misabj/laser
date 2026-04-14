import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import products from "../data/products";
import "./PopularServices.css";

export default function PopularServices() {
  return (
    <section className="section popular-services" id="proizvodi">
      <div className="container text-center">
        <span className="section-label">NAŠI PROIZVODI</span>
        <h2 className="section-title">
          Najpopularniji <span className="gradient-text">aparati</span>
        </h2>
        <p className="section-subtitle">
          Otkrijte našu ponudu profesionalnih laserskih aparata za estetske
          salone — svaki aparat donosi vrhunske rezultate.
        </p>

        <div className="products-grid">
          {products.slice(0, 4).map((product) => (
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
                {product.badge && (
                  <span className="product-card-badge">{product.badge}</span>
                )}
              </div>
              <div className="product-card-body">
                <div className="product-card-header">
                  <h3>{product.shortName}</h3>
                  <span className="product-card-price">{product.price}</span>
                </div>
                <p className="product-card-desc">{product.tagline}</p>
                {product.tags && (
                  <div className="product-card-tags">
                    {product.tags.map((tag, i) => (
                      <span className="product-card-tag" key={i}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <span className="product-card-btn">
                  <FaArrowRight /> Saznaj više
                </span>
              </div>
            </Link>
          ))}
        </div>

        <Link to="/proizvodi" className="view-all-link">
          Pogledaj ceo katalog <FaArrowRight />
        </Link>
      </div>
    </section>
  );
}
