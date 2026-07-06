
import "./Footer.css";

import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* 1. BRAND INFO & SOCIALS */}
        <div className="footer-column footer-brand">
          <h3>SHOP HAVEN</h3>
          <p>Curated luxury, delivered worldwide.</p>
          <div className="social-icons">
            <a href="https://facebook.com" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://instagram.com" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://twitter.com" aria-label="Twitter">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* 2. CUSTOMER SERVICE LINKS */}
        <div className="footer-column">
          <h4>Customer Service</h4>
          <ul>
            <li>
              <a href="/faq">FAQ</a>
            </li>
            <li>
              <a href="/shipping">Shipping & Returns</a>
            </li>
            <li>
              <a href="/warranty">Warranty</a>
            </li>
            <li>
              <a href="/contact">Contact Us</a>
            </li>
          </ul>
        </div>

        {/* 3. QUICK LINKS */}
        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="/about">About Shop Haven</a>
            </li>
            <li>
              <a href="/collections">All Collections</a>
            </li>
            <li>
              <a href="/brands">Shop By Brand</a>
            </li>
            <li>
              <a href="/careers">Careers</a>
            </li>
          </ul>
        </div>

        {/* 4. NEWSLETTER SIGNUP */}
        <div className="footer-column footer-newsletter">
          <h4>Stay Updated</h4>
          <p>
            Get exclusive deals and new arrival alerts straight to your inbox.
          </p>
          <div className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Email for newsletter"
            />
            <button type="submit" className="subscribe-btn">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      {/* COPYRIGHT BAR */}
      <div className="footer-bottom-bar">
        <p>
          &copy; {new Date().getFullYear()} Shop Haven. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
