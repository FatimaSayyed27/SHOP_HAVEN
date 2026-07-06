import "./MichaelKorsPage.css";

import ProductCard from "../../Components/ProductGrid/ProductGrid";
import bag1 from "../../assets/bag1.png";
import bag2 from "../../assets/bag2.png";
import bag3 from "../../assets/bag3.png";
import bag4 from "../../assets/bag4.png";

const michaelKorsProducts = [
  { id: 101, name: "Lolla Medium Logo Embossed", price: 349.0, imageUrl: bag1 },
  { id: 102, name: "Lolla Medium Logo Embossed", price: 349.0, imageUrl: bag2 },
  {
    id: 103,
    name: "Nolita Medium Nubuck Convertible",
    price: 498.0,
    imageUrl: bag3,
  },
  {
    id: 104,
    name: "Hamilton Moderne Small Leather",
    price: 398.0,
    imageUrl: bag4,
  },
];

const FilterSection = () => (
  <div className="filter-sidebar">
    <h3>REFINE BY</h3>
    <div className="filter-group">
      <h4>BAG TYPE +</h4>
    </div>
    <div className="filter-group">
      <h4>BAG GROUP +</h4>
    </div>
    <div className="filter-group">
      <h4>COLOUR +</h4>
    </div>
    <div className="filter-group">
      <h4>PRICE +</h4>
    </div>
    <div className="filter-group">
      <h4>SUSTAINABLE +</h4>
    </div>
    <div className="filter-group">
      <h4>SIZE +</h4>
    </div>
  </div>
);

function MichaelKorsPage() {
  return (
    <div className="mk-page-container">
      {/* 1. Header Navigation and Brand Banner */}
      <div className="mk-header-banner">
        <p className="mk-track-order">Track My Order</p>

        <h1 className="mk-brand-title">MICHAEL KORS</h1>
        <div className="mk-nav-links">
          <a href="#trending">TRENDING NOW</a>
          <a href="#new">NEW</a>
          <a href="#women">WOMEN</a>
          <a href="#men">MEN</a>
        </div>
      </div>

      {/* 2. Main Content Area (Sidebar + Grid) */}
      <div className="mk-main-content">
        {/* a. Refine Sidebar */}
        <FilterSection />

        {/* b. Product Listing */}
        <div className="mk-product-listing">
          <p className="mk-breadcrumbs">Women / Handbags</p>
          <div className="listing-controls">
            <h2>HANDBAGS</h2>
            <div className="sort-by">
              <span>Sort by: **RELEVANCE**</span>
              <span className="product-count">468 Products</span>
            </div>
          </div>

          {/* The Product Grid */}
          <div className="mk-product-grid">
            {michaelKorsProducts.map((product) => (
              <div key={product.id} className="mk-product-placeholder">
                <div className="mk-image-box">
                  <span className="in-demand">IN DEMAND</span>
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="mk-product-img"
                  />
                </div>
                <p className="mk-product-name">{product.name}</p>
                <p className="mk-product-price">${product.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MichaelKorsPage;
