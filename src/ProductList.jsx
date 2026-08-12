import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image:
          'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=400&q=80',
        description: 'Removes toxins and releases oxygen at night.',
        cost: 349,
      },
      {
        name: 'Areca Palm',
        image:
          'https://images.unsplash.com/photo-1602923668104-8f9e03e77e42?auto=format&fit=crop&w=400&q=80',
        description: 'A lush, air-purifying palm perfect for bright rooms.',
        cost: 599,
      },
      {
        name: 'Peace Lily',
        image:
          'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=400&q=80',
        description: 'Elegant white blooms and excellent air-cleaning power.',
        cost: 429,
      },
      {
        name: 'Boston Fern',
        image:
          'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=400&q=80',
        description: 'Lush, feathery fronds that thrive in humidity.',
        cost: 299,
      },
      {
        name: 'Rubber Plant',
        image:
          'https://images.unsplash.com/photo-1622557850710-9d1eecc21f31?auto=format&fit=crop&w=400&q=80',
        description: 'Glossy, broad leaves that purify indoor air.',
        cost: 459,
      },
      {
        name: 'Spider Plant',
        image:
          'https://images.unsplash.com/photo-1572686867919-64a537923d5f?auto=format&fit=crop&w=400&q=80',
        description: 'Easy-care plant known for removing airborne toxins.',
        cost: 249,
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image:
          'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?auto=format&fit=crop&w=400&q=80',
        description: 'Calming fragrance, perfect for bedrooms and patios.',
        cost: 379,
      },
      {
        name: 'Jasmine',
        image:
          'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=400&q=80',
        description: 'Sweetly scented night-blooming climber.',
        cost: 399,
      },
      {
        name: 'Rosemary',
        image:
          'https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=400&q=80',
        description: 'Fragrant herb that doubles as a kitchen staple.',
        cost: 199,
      },
      {
        name: 'Mint',
        image:
          'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=400&q=80',
        description: 'Refreshing aroma, great for teas and cooking.',
        cost: 179,
      },
      {
        name: 'Gardenia',
        image:
          'https://images.unsplash.com/photo-1567748157439-651aca2ff064?auto=format&fit=crop&w=400&q=80',
        description: 'Creamy white blooms with an intoxicating scent.',
        cost: 549,
      },
      {
        name: 'Eucalyptus',
        image:
          'https://images.unsplash.com/photo-1584736286279-4fed6e1e5364?auto=format&fit=crop&w=400&q=80',
        description: 'Fresh, spa-like fragrance and striking foliage.',
        cost: 349,
      },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      {
        name: 'ZZ Plant',
        image:
          'https://images.unsplash.com/photo-1632321952889-c9c1e2b1b8a3?auto=format&fit=crop&w=400&q=80',
        description: 'Thrives on neglect — perfect for busy schedules.',
        cost: 429,
      },
      {
        name: 'Pothos',
        image:
          'https://images.unsplash.com/photo-1611211232932-da3113c6b432?auto=format&fit=crop&w=400&q=80',
        description: 'Trailing vine that tolerates low light beautifully.',
        cost: 229,
      },
      {
        name: 'Aloe Vera',
        image:
          'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=400&q=80',
        description: 'Hardy succulent with soothing gel-filled leaves.',
        cost: 249,
      },
      {
        name: 'Cactus',
        image:
          'https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=400&q=80',
        description: 'Needs almost no watering and loves sunny spots.',
        cost: 199,
      },
      {
        name: 'Succulent Mix',
        image:
          'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=400&q=80',
        description: 'A cheerful assortment of easy-care succulents.',
        cost: 289,
      },
      {
        name: 'Dracaena',
        image:
          'https://images.unsplash.com/photo-1616500163246-742b1dc27637?auto=format&fit=crop&w=400&q=80',
        description: 'Tall, striking foliage that tolerates low light.',
        cost: 399,
      },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const isInCart = (name) =>
    cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(
      addItem({
        name: plant.name,
        image: plant.image,
        cost: plant.cost,
      })
    );
  };

  return (
    <div className="product-list-page">
      <nav className="navbar">
        <div className="nav-brand">
          <Link to="/">🌿 Paradise Nursery</Link>
        </div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Plants</Link>
          <Link to="/cart" className="cart-link">
            🛒 Cart
            <span className="cart-count">{totalCartItems}</span>
          </Link>
        </div>
      </nav>

      <div className="product-list-content">
        <h1>Our Plant Collection</h1>

        {plantsArray.map((categoryGroup) => (
          <div className="category-section" key={categoryGroup.category}>
            <h2 className="category-title">{categoryGroup.category}</h2>
            <div className="plants-grid">
              {categoryGroup.plants.map((plant) => {
                const added = isInCart(plant.name);
                return (
                  <div className="plant-card" key={plant.name}>
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="plant-thumbnail"
                    />
                    <h3 className="plant-name">{plant.name}</h3>
                    <p className="plant-description">{plant.description}</p>
                    <p className="plant-price">₹{plant.cost}</p>
                    <button
                      className="add-to-cart-btn"
                      disabled={added}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {added ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
