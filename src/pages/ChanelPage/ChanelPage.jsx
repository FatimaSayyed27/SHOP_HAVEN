
import "./ChanelPage.css";

import chanel1 from "../../assets/chanel1.png";
import chanel2 from "../../assets/chanel2.png";
import chanel3 from "../../assets/chanel3.png";
import chanel4 from "../../assets/chanel4.png";

const ChanelPage = () => {
  const chanelProducts = [
    {
      id: 1,
      name: "Classic Coco Perfume",
      price: "$10,200",
      imageUrl: chanel1,
    },
    { id: 2, name: "Chanel No. 5 Perfume", price: "$165", imageUrl: chanel2 },
    { id: 3, name: "Gabreille classic", price: "$1,050", imageUrl: chanel3 },
    { id: 4, name: "Classic BLEU", price: "$7,500", imageUrl: chanel4 },
  ];

  return (
    <div className="chanel-page">
      {/* Hero Section */}
      <header className="brand-header">
        <h1>CHANEL</h1>
        <p className="subtitle">High Fashion • Fragrance • Accessories</p>
      </header>

      {/* Product Grid */}
      <div className="product-grid">
        {chanelProducts.map((product) => (
          <div key={product.id} className="product-card">
            <div className="image-container">
              <img src={product.imageUrl} alt={product.name} />
            </div>
            <h3>{product.name}</h3>
            <p className="price">{product.price}</p>
            <button className="view-btn">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChanelPage;
