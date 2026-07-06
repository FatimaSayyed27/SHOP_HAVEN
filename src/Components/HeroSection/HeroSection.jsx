import "./HeroSection.css";

function HeroSection() {
  return (
    <div className="hero-container">
      <div className="hero-background-image"></div>

      <div className="hero-content">
        <h1 className="fade-in">Experience The Future Of Fashion.</h1>

        <p className="fade-in delay-200">
          Shop Haven curates limited-edition collections and guarantees
          unparalleled quality.
        </p>

        <div className="hero-btns fade-in delay-400">
          <a href="/shop" className="btn-primary">
            SHOP NEW ARRIVALS
          </a>

          <a href="/collections" className="btn-secondary">
            EXPLORE COLLECTIONS
          </a>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
