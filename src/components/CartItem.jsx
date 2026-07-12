import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Header from './Header';
import { increaseQuantity, decreaseQuantity, removeItem } from '../redux/CartSlice';
import './CartItem.css';

function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const [checkoutMessage, setCheckoutMessage] = useState(false);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = items.reduce((sum, item) => sum + item.quantity * item.price, 0);

  const handleCheckout = () => {
    setCheckoutMessage(true);
  };

  return (
    <div className="page cart-page">
      <Header />
      <main className="cart-main">
        <div className="cart-intro">
          <span className="eyebrow">Your Order</span>
          <h1>Shopping Cart</h1>
        </div>

        <div className="cart-summary-bar">
          <div>
            <span className="summary-label">Total Plants</span>
            <span className="summary-value">{totalItems}</span>
          </div>
          <div>
            <span className="summary-label">Total Cost</span>
            <span className="summary-value">${totalCost.toFixed(2)}</span>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty. Time to bring some green into your life.</p>
            <Link to="/products" className="continue-btn">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((item) => (
                <li className="cart-row" key={item.id}>
                  <div className="cart-row-thumb">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="cart-row-info">
                    <h3>{item.name}</h3>
                    <span className="cart-row-category">{item.category}</span>
                  </div>
                  <div className="cart-row-price">
                    <span className="cart-label">Unit price</span>
                    <span className="price-value">${item.price.toFixed(2)}</span>
                  </div>
                  <div className="cart-row-qty">
                    <span className="cart-label">Quantity</span>
                    <div className="qty-controls">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                      >
                        −
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => dispatch(increaseQuantity(item.id))}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="cart-row-total">
                    <span className="cart-label">Subtotal</span>
                    <span className="price-value">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                  <button
                    type="button"
                    className="delete-btn"
                    aria-label={`Remove ${item.name} from cart`}
                    onClick={() => dispatch(removeItem(item.id))}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>

            <div className="cart-actions">
              <Link to="/products" className="continue-btn">
                Continue Shopping
              </Link>
              <div className="checkout-block">
                <button type="button" className="checkout-btn" onClick={handleCheckout}>
                  Checkout
                </button>
                {checkoutMessage && <p className="checkout-note">Coming soon! Checkout isn't hooked up just yet.</p>}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default CartItem;
