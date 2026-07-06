
import { Link } from 'react-router-dom';
import './CartPage.css';
import chanel1 from '../../assets/chanel1.png';

const CartPage = () => {
  
  const cartItems = [
    {
      id: 1,
      name: "Chanel Coco Perfume",
      price: 20350,
      quantity: 1,
      imageUrl: chanel1, 
    }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="cart-page">
      <div className="cart-container">
        <header className="cart-header">
          <h1>YOUR SHOPPING BAG</h1>
          <p>{cartItems.length} ITEM(S)</p>
        </header>

        {cartItems.length > 0 ? (
          <div className="cart-content">
            {/* Left side: Items List */}
            <div className="cart-items-list">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item-row">
                  <div className="cart-item-image">
                    <img src={item.imageUrl} alt={item.name} />
                  </div>
                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p className="item-price">${item.price.toLocaleString()}</p>
                    <div className="item-controls">
                      <span>Qty: {item.quantity}</span>
                      <button className="remove-btn">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right side: Summary */}
            <div className="cart-summary">
              <h2>ORDER SUMMARY</h2>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>Complimentary</span>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              <button className="checkout-btn">PROCEED TO CHECKOUT</button>
              <Link to="/" className="continue-shopping">Continue Shopping</Link>
            </div>
          </div>
        ) : (
          <div className="empty-cart">
            <p>Your bag is currently empty.</p>
            <Link to="/" className="explore-btn">EXPLORE COLLECTIONS</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;