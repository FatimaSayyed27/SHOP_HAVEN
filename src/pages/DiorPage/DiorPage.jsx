
import './DiorPage.css';

// Import your images
import dior1 from '../../assets/dior1.png';
import dior2 from '../../assets/dior2.png';
import dior3 from '../../assets/dior3.png';
import dior4 from '../../assets/dior4.png';
import dior5 from '../../assets/dior5.png';

const DiorPage = () => {
  const products = [
    { id: 1, name: "Lady Dior Bag", price: "$6,500", img: dior1, tag: "Iconic" },
    { id: 2, name: "Christian Dior", price: "$145", img: dior2, tag: "Best Seller" },
    { id: 3, name: "Sauvage Fragrance", price: "$1,150", img: dior3, tag: "New" },
    { id: 4, name: "Dior Book Tote", price: "$3,800", img: dior4, tag: "Classic" },
    { id: 5, name: "Walk'n'Dior Sneaker", price: "$990", img: dior5, tag: "Popular" },
  ];

  return (
    <div className="dior-page">
      {/* PROFESSIONAL HEADER */}
      <header className="dior-header">
        <span className="collection-label">Haute Couture</span>
        <h1 className="dior-logo-text">DIOR</h1>
        <div className="dior-divider"></div>
        <p className="dior-description">
          Discover the essence of French elegance and timeless luxury.
        </p>
      </header>

      {/* ATTRACTIVE PRODUCT GRID */}
      <div className="dior-grid">
        {products.map((item) => (
          <div key={item.id} className="dior-item-card">
            <div className="dior-img-container">
              {item.tag && <span className="product-tag">{item.tag}</span>}
              <img src={item.img} alt={item.name} />
              <div className="dior-overlay">
                <button className="add-to-cart">Quick Shop</button>
              </div>
            </div>
            <div className="dior-item-info">
              <h3>{item.name}</h3>
              <p className="dior-price">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiorPage;