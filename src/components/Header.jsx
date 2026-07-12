import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Header.css';

function Header() {
  const location = useLocation();
  const items = useSelector((state) => state.cart.items);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="site-header">
      <Link to="/" className="brand">
        <span className="brand-leaf" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26">
            <path
              d="M12 2C7 2 3 6 3 11c0 6 9 11 9 11s9-5 9-11c0-5-4-9-9-9z"
              fill="var(--gold-sun)"
            />
            <path d="M12 6v12M12 10c-2-1-4 0-5 2M12 14c2-1 4 0 5 2" stroke="var(--forest-deep)" strokeWidth="1.2" fill="none" />
          </svg>
        </span>
        Paradise Nursery
      </Link>

      <nav className="main-nav" aria-label="Primary">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
          Home
        </Link>
        <Link to="/products" className={location.pathname === '/products' ? 'active' : ''}>
          Plants
        </Link>
        <Link to="/cart" className={`cart-link ${location.pathname === '/cart' ? 'active' : ''}`}>
          <span className="cart-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path
                d="M6 6h15l-1.5 9h-12z M6 6l-1-3H2 M9 20a1 1 0 1 0 0.001 0 M18 20a1 1 0 1 0 0.001 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>
            <span className="cart-count" data-testid="cart-count">
              {totalItems}
            </span>
          </span>
          Cart
        </Link>
      </nav>
    </header>
  );
}

export default Header;
