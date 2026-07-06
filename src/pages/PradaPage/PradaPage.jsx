import "./PradaPage.css";

import prada1 from "../../assets/prada1.png";
import prada2 from "../../assets/prada2.png";
import prada3 from "../../assets/prada3.png";
import prada4 from "../../assets/prada4.png";

const PradaPage = () => {
  const products = [
    { id: 1, name: "Galleria Saffiano Bag", price: "$4,200", img: prada1 },
    { id: 2, name: "Re-Nylon Bucket Hat", price: "$695", img: prada2 },
    { id: 3, name: "Brushed Loafers", price: "$1,150", img: prada3 },
    { id: 4, name: "Cleo Shoulder Bag", price: "$3,750", img: prada4 },
  ];

  return (
    <div className="prada-container">
      <header className="prada-header">
        <h1 className="prada-logo-text">PRADA</h1>
        <p className="prada-subtitle">MILANO</p>
      </header>

      <div className="prada-horizontal-grid">
        {products.map((product) => (
          <div key={product.id} className="prada-product-card">
            <div className="image-wrapper">
              <img src={product.img} alt={product.name} />
            </div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <p>{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PradaPage;
