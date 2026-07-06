
import './GucciPage.css';
import ProductCard from '../../Components/ProductCard/ProductCard';

// Image imports
import gucci1 from '../../assets/guc1.png';
import gucci2 from '../../assets/guc2.png';
import gucci3 from '../../assets/guc3.png'; 
import gucci4 from '../../assets/guc4.png';
import gucci5 from '../../assets/guc5.png';
import gucci6 from '../../assets/perfume2.png'

const gucciProducts = [
  { id: 201, brand: "GUCCI", name: "Ophidia GG Supreme Tote", price: 2550.00, imageUrl: gucci1 },
  { id: 202, brand: "GUCCI", name: "Gucci Bloom Eau de shoes", price: 155.00, imageUrl: gucci2 },
  { id: 203, brand: "GUCCI", name: "Horsebit 1955 Shoulder Bag", price: 2890.00, imageUrl: gucci3 },
  { id: 204, brand: "GUCCI", name: "GG Marmont Leather Belt", price: 520.00, imageUrl: gucci4 },
  { id: 205, brand: "GUCCI", name: "Gucci Bloom Eau de Parfum", price: 2950.00, imageUrl: gucci5 },
  { id: 206, brand: "GUCCI", name: "Gucci Flora Perfume", price: 850.00, imageUrl: gucci6 },
];

function GucciPage() {
  return (
    <div className="gucci-container">
      {/* Editorial Hero Section */}
      <div className="gucci-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="fade-in">NEW COLLECTION 2025</span>
          <h1 className="fade-in delay-200">GUCCI</h1>
          <p className="fade-in delay-400">
            Experience the future of Italian fashion. Redefining luxury through 
            unparalleled craftsmanship and visionary design.
          </p>
          <div className="hero-actions fade-in delay-600">
            <button className="btn-gold">SHOP NEW ARRIVALS</button>
            <button className="btn-outline">EXPLORE ALL</button>
          </div>
        </div>
      </div>

      {/* Product Section */}
      <div className="shop-layout">
        <aside className="sidebar-filters">
          <h3>REFINE BY</h3>
          <div className="filter-item">CATEGORY <span>+</span></div>
          <div className="filter-item">MATERIAL <span>+</span></div>
          <div className="filter-item">PRICE <span>+</span></div>
        </aside>

        <main className="product-main">
          <div className="grid-header">
            <h2>HANDBAGS & ACCESSORIES</h2>
            <span>{gucciProducts.length} Products</span>
          </div>
          
          <div className="gucci-product-grid">
            {gucciProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default GucciPage;