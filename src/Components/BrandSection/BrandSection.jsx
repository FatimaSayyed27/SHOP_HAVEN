
import { Link } from "react-router-dom";
import "./BrandSection.css";

import gucciLogo from "../../assets/guccii.png";
import chanelLogo from "../../assets/chanell.png";
import lvLogo from "../../assets/louis.png";
import pradaLogo from "../../assets/prada.png";
import diorLogo from "../../assets/dior.png";

const luxuryBrands = [
  { name: "Gucci", imgPath: gucciLogo, path: "/brands/gucci" },
  { name: "Chanel", imgPath: chanelLogo, path: "/brands/chanel" },
  { name: "Louis Vuitton", imgPath: lvLogo, path: "/brands/lv" },
  { name: "Dior", imgPath: diorLogo, path: "/brands/dior" },
  { name: "Prada", imgPath: pradaLogo, path: "/brands/prada" },
];

function BrandsSection() {
  const displayBrands = [...luxuryBrands, ...luxuryBrands];

  return (
    <section className="brands-carousel-section">
      <div className="section-title">
        <span className="line"></span>
        <h2>SHOP BY EXCLUSIVE BRAND</h2>
        <span className="line"></span>
      </div>

      <div className="carousel-container">
        <div className="carousel-track">
          {displayBrands.map((brand, index) => (
            <Link to={brand.path} key={index} className="brand-item">
              <div className="logo-circle">
                <img src={brand.imgPath} alt={brand.name} />
              </div>
              <p className="brand-label">{brand.name}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandsSection;
