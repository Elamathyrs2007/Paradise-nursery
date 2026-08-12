import React from 'react';
import { useNavigate } from 'react-router-dom';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/products');
  };

  return (
    <div className="landing-page">
      <div className="landing-overlay">
        <div className="landing-content">
          <h1 className="landing-title">Paradise Nursery</h1>
          <p className="landing-tagline">
            Where Green Meets Serenity — bring nature home.
          </p>
          <button className="get-started-btn" onClick={handleGetStarted}>
            Get Started
          </button>
        </div>
      </div>

      <AboutUs />
    </div>
  );
}

export default App;
