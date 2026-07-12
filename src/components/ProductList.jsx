import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Header from './Header';
import { addItem } from '../redux/CartSlice';
import plantCategories from '../data/plants';
import './ProductList.css';

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const cartItemIds = new Set(cartItems.map((item) => item.id));

  const handleAddToCart = (plant, category) => {
    dispatch(
      addItem({
        id: plant.id,
        name: plant.name,
        price: plant.price,
        image: plant.image,
        category,
      })
    );
  };

  return (
    <div className="page product-page">
      <Header />
      <main className="product-main">
        <div className="product-intro">
          <span className="eyebrow">The Collection</span>
          <h1>Shop houseplants</h1>
          <p>Pick your favorites below — every plant ships potted and ready to grow.</p>
        </div>

        {plantCategories.map((group) => (
          <section className="category-section" key={group.category}>
            <div className="category-heading">
              <h2>{group.category}</h2>
              <p>{group.blurb}</p>
            </div>
            <div className="product-grid">
              {group.plants.map((plant) => {
                const isInCart = cartItemIds.has(plant.id);
                return (
                  <article className="product-card" key={plant.id}>
                    <div className="product-thumb">
                      <img src={plant.image} alt={plant.name} loading="lazy" />
                    </div>
                    <div className="product-body">
                      <h3>{plant.name}</h3>
                      <p className="product-desc">{plant.description}</p>
                      <div className="product-footer">
                        <span className="product-price">${plant.price.toFixed(2)}</span>
                        <button
                          type="button"
                          className="add-to-cart-btn"
                          disabled={isInCart}
                          onClick={() => handleAddToCart(plant, group.category)}
                        >
                          {isInCart ? 'Added' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;
