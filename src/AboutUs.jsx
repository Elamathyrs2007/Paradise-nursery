import React from 'react';
import './AboutUs.css';

function AboutUs() {
  return (
    <section className="about-us" id="about-us">
      <div className="about-us-container">
        <h2>About Paradise Nursery</h2>
        <p>
          Paradise Nursery has been bringing the beauty of nature into homes
          and offices since 2010. What started as a small family-run
          greenhouse has grown into a beloved online destination for plant
          lovers everywhere.
        </p>
        <p>
          We believe every space deserves a little greenery. Our team of
          horticulturists hand-selects and nurtures every plant we sell,
          ensuring you receive happy, healthy greenery that's ready to
          thrive in your home.
        </p>
        <p>
          From air-purifying favorites to low-maintenance succulents and
          fragrant aromatic blooms, our curated collection is designed to
          suit every lifestyle, skill level, and space — because we believe
          everyone deserves a little paradise.
        </p>

        <div className="about-us-values">
          <div className="value-card">
            <h3>🌱 Sustainably Grown</h3>
            <p>Our plants are grown using eco-friendly, sustainable practices.</p>
          </div>
          <div className="value-card">
            <h3>🚚 Carefully Delivered</h3>
            <p>Every order is packaged with care to arrive happy and healthy.</p>
          </div>
          <div className="value-card">
            <h3>💚 Expert Support</h3>
            <p>Our plant experts are always here to help your greenery thrive.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
