import { FaRegHeart, FaShoppingBag } from "react-icons/fa";
import "./ProductCard.css";

const ProductCard = ({ product }) => (
  <div className="product-card">
    <div className="card-image-container">
      <span className="badge-luxury">NEW</span>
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
      <p className="card-price">
        ${product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
      </p>
    </div>
  </div>
);

export default ProductCard;
