import "./LVPage.css";

import lv1 from "../../assets/lv1.png";
import lv2 from "../../assets/lv2.png";
import lv3 from "../../assets/lv3.png";
import lv4 from "../../assets/lv4.png";

const LVPage = () => {
  const lvProducts = [
    {
      id: 1,
      name: "Neverfull MM",
      price: "$2,030",
      imageUrl: lv1,
      type: "Monogram Canvas",
    },
    {
      id: 2,
      name: "Zippy Wallet",
      price: "$850",
      imageUrl: lv2,
      type: "Leather Goods",
    },
    {
      id: 3,
      name: "LV Archlight Sneaker",
      price: "$1,210",
      imageUrl: lv3,
      type: "Footwear",
    },
    {
      id: 4,
      name: "Horizon 55 Suitcase",
      price: "$3,400",
      imageUrl: lv4,
      type: "Travel",
    },
  ];

  return (
    <div className="lv-container">
      {/* LUXURY BANNER */}
      <div className="lv-hero-banner">
        <div className="lv-banner-text">
          <p className="lv-since">Maison Fondée en 1854</p>
          <h1 className="lv-title">LOUIS VUITTON</h1>
          <div className="lv-accent-line"></div>
        </div>
      </div>

      {/* PRODUCT SECTION */}
      <section className="lv-content">
        <div className="lv-section-header">
          <h2>THE SELECTION</h2>
          <p>Exquisite craftsmanship and timeless style.</p>
        </div>

        <div className="lv-product-grid">
          {lvProducts.map((product) => (
            <div key={product.id} className="lv-card">
              <div className="lv-image-box">
                <img src={product.imageUrl} alt={product.name} />
                <div className="lv-hover-overlay">
                  <span>Discover</span>
                </div>
              </div>
              <div className="lv-details">
                <span className="lv-type">{product.type}</span>
                <h3 className="lv-item-name">{product.name}</h3>
                <p className="lv-item-price">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LVPage;
