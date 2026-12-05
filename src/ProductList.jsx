import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

// NOTE: keep the image URLs from the skeleton's plantsArray if you prefer;
// replace each REPLACE_WITH_IMAGE_URL_... with a real image link.
const plantsArray = [
  {
    category: "Air Purifying Plants",
    plants: [
      { name: "Snake Plant", image: 'REPLACE_WITH_IMAGE_URL_FOR_SNAKE_PLANT', description: 'A lovely snake plant for your home.', cost: '$10' },
      { name: "Spider Plant", image: 'REPLACE_WITH_IMAGE_URL_FOR_SPIDER_PLANT', description: 'A lovely spider plant for your home.', cost: '$12' },
      { name: "Peace Lily", image: 'REPLACE_WITH_IMAGE_URL_FOR_PEACE_LILY', description: 'A lovely peace lily for your home.', cost: '$14' },
      { name: "Boston Fern", image: 'REPLACE_WITH_IMAGE_URL_FOR_BOSTON_FERN', description: 'A lovely boston fern for your home.', cost: '$16' },
      { name: "Rubber Plant", image: 'REPLACE_WITH_IMAGE_URL_FOR_RUBBER_PLANT', description: 'A lovely rubber plant for your home.', cost: '$18' },
      { name: "Aloe Vera", image: 'REPLACE_WITH_IMAGE_URL_FOR_ALOE_VERA', description: 'A lovely aloe vera for your home.', cost: '$20' },
    ],
  },
  {
    category: "Aromatic Fragrant Plants",
    plants: [
      { name: "Lavender", image: 'REPLACE_WITH_IMAGE_URL_FOR_LAVENDER', description: 'A lovely lavender for your home.', cost: '$22' },
      { name: "Jasmine", image: 'REPLACE_WITH_IMAGE_URL_FOR_JASMINE', description: 'A lovely jasmine for your home.', cost: '$24' },
      { name: "Rosemary", image: 'REPLACE_WITH_IMAGE_URL_FOR_ROSEMARY', description: 'A lovely rosemary for your home.', cost: '$26' },
      { name: "Mint", image: 'REPLACE_WITH_IMAGE_URL_FOR_MINT', description: 'A lovely mint for your home.', cost: '$28' },
      { name: "Lemon Balm", image: 'REPLACE_WITH_IMAGE_URL_FOR_LEMON_BALM', description: 'A lovely lemon balm for your home.', cost: '$30' },
      { name: "Hyacinth", image: 'REPLACE_WITH_IMAGE_URL_FOR_HYACINTH', description: 'A lovely hyacinth for your home.', cost: '$32' },
    ],
  },
  {
    category: "Insect Repellent Plants",
    plants: [
      { name: "Oregano", image: 'REPLACE_WITH_IMAGE_URL_FOR_OREGANO', description: 'A lovely oregano for your home.', cost: '$34' },
      { name: "Marigold", image: 'REPLACE_WITH_IMAGE_URL_FOR_MARIGOLD', description: 'A lovely marigold for your home.', cost: '$36' },
      { name: "Geraniums", image: 'REPLACE_WITH_IMAGE_URL_FOR_GERANIUMS', description: 'A lovely geraniums for your home.', cost: '$38' },
      { name: "Basil", image: 'REPLACE_WITH_IMAGE_URL_FOR_BASIL', description: 'A lovely basil for your home.', cost: '$40' },
      { name: "Citronella", image: 'REPLACE_WITH_IMAGE_URL_FOR_CITRONELLA', description: 'A lovely citronella for your home.', cost: '$42' },
      { name: "Catnip", image: 'REPLACE_WITH_IMAGE_URL_FOR_CATNIP', description: 'A lovely catnip for your home.', cost: '$44' },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const calculateTotalQuantity = () =>
    cartItems ? cartItems.reduce((total, item) => total + item.quantity, 0) : 0;

  // Button is disabled while the plant is in the cart (re-enables if deleted)
  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };
  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };
  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };
  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div>
      <div className="navbar">
        <div className="brand" onClick={handleHomeClick}>Paradise Nursery</div>
        <div>
          <a href="#" onClick={handleHomeClick}>Home</a>
          <a href="#" onClick={handlePlantsClick}>Plants</a>
          <a href="#" onClick={handleCartClick}>
            <span className="cart-icon-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" height="42" width="42">
                <rect width="156" height="156" fill="none"></rect>
                <circle cx="80" cy="216" r="12"></circle>
                <circle cx="184" cy="216" r="12"></circle>
                <path d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8" fill="none" stroke="#faf9f9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></path>
              </svg>
              <span className="cart_quantity_count">{calculateTotalQuantity()}</span>
            </span>
          </a>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h1><div>{category.category}</div></h1>
              <div className="product-list">
                {category.plants.map((plant, plantIndex) => (
                  <div className="product-card" key={plantIndex}>
                    <img className="product-image" src={plant.image} alt={plant.name} />
                    <div className="product-title">{plant.name}</div>
                    <div className="product-description">{plant.description}</div>
                    <div className="product-cost">{plant.cost}</div>
                    <button
                      className={`product-button ${isInCart(plant.name) ? 'added' : ''}`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={isInCart(plant.name)}
                    >
                      {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;