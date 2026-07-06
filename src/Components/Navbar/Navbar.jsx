
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="luxury-navbar">
      <div className="nav-container">
        {/* Left Side: Logo */}
        <Link to="/" className="nav-logo">SHOP HAVEN</Link>

        {/* Center: Navigation Links */}
        <ul className="nav-links">
          <li><Link to="/brands/gucci">GUCCI</Link></li>
          <li><Link to="/brands/michael-kors">MICHAEL KORS</Link></li>
          <li><Link to="/brands/chanel">CHANEL</Link></li>
        </ul>

        {/* Right Side: Search, Login, and Bag */}
        <div className="nav-utilities">
          <div className="search-container">
            <input type="text" placeholder="Search products..." className="search-input" />
            <span className="search-icon">🔍</span>
          </div>
          
          <Link to="/login" className="nav-item login-link">LOGIN</Link>
          
          <Link to="/cart" className="nav-item bag-container">
            <span className="bag-icon">👜</span>
            <span className="bag-count">0</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;