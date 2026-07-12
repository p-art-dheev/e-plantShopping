import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import AboutUs from './components/AboutUs';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import heroBg from './assets/hero-bg.svg';
import './App.css';

function LandingPage() {
  return (
    <section className="landing" style={{ '--hero-image': `url(${heroBg})` }}>
      <div className="landing-overlay" />
      <div className="landing-content">
        <span className="landing-eyebrow">A greenhouse, delivered</span>
        <h1 className="landing-title">Paradise Nursery</h1>
        <AboutUs />
        <Link to="/products" className="get-started-btn">
          Get Started
        </Link>
      </div>
    </section>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
    </Routes>
  );
}

export default App;
