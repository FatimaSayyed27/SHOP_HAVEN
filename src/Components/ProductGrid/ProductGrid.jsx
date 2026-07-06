
import "./ProductGrid.css";

import { FaRegHeart, FaShoppingBag } from "react-icons/fa";

import guccishoes from "../../assets/shoes.png";
import chanelperfume from "../../assets/perfume.png";
import lvbag from "../../assets/lvbag.png";
import korsbag from "../../assets/kors.png";

// --- MOCK PRODUCT DATA ---
const featuredProducts = [
  {
    id: 1,
    brand: "Gucci",
    name: "Gucci Supreme Shoes",
    price: 1899.99,
    imageUrl: guccishoes,
  },
  {
    id: 2,
    brand: "Chanel",
    name: "Classic Pink Perfume",
    price: 999.5,
    imageUrl: chanelperfume,
  },
  {
    id: 3,
    brand: "Louis Vuitton",
    name: "Monogram Eclipse Backpack",
    price: 2450.0,
    imageUrl: lvbag,
  },
  {
    id: 4,
    brand: "Michel Kors",
    name: "Saddle Bag - Black",
    price: 1699.0,
    imageUrl: korsbag,
  },
];

const ProductCard = ({ product }) => (
  <div className="product-card">
    <div className="card-image-container">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="product-image"
      />

      <div className="quick-actions">
        <button className="action-btn" title="Add to Wishlist">
          <FaRegHeart />
        </button>
        <button className="action-btn bag-btn" title="Add to Bag">
          <FaShoppingBag />
        </button>
      </div>
    </div>
    <div className="card-info">
      <p className="card-brand">{product.brand}</p>
      <h3 className="card-name">{product.name}</h3>
      <p className="card-price">${product.price.toFixed(2)}</p>
    </div>
  </div>
);

function ProductGrid() {
  return (
    <div className="product-grid-section">
      <h2 className="grid-title">Featured New Arrivals</h2>
      <div className="grid-container">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="grid-footer">
        <a href="/shop/all" className="view-all-btn">
          VIEW ALL PRODUCTS
        </a>
      </div>
    </div>
  );
}

export default ProductGrid;
