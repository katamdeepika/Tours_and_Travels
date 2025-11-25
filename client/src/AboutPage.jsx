// src/AboutPage.jsx
import React from 'react';
import './AboutPage.css';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  return (
    <div className="about-container">
      <h2>About Tours and Travels</h2>
      <p>
        Tours and Travels is your trusted travel partner, offering tailor-made travel packages for all types of explorers.
        Whether you're dreaming of a romantic getaway in Paris, an adventurous safari in Africa, or a relaxing beach vacation in Bali — we’ve got you covered.
      </p>

      <h3>Our Mission</h3>
      <p>
        Our mission is to make travel easy, affordable, and unforgettable. We aim to bring you the best destinations,
        top-tier customer service, and a smooth booking experience from start to finish.
      </p>

      <h3>Why Travel With Us?</h3>
      <ul>
        <li>Customized tour packages</li>
        <li>Budget-friendly options</li>
        <li>24/7 travel support</li>
        <li>Expert travel consultants</li>
        <li>Over 10 years of experience in the industry</li>
      </ul>

      <h3>Meet Our Team</h3>
      <p>
        Our passionate team is made up of world explorers, travel planners, and customer care heroes who are here to make your journey unforgettable.
      </p>

      <p className="back">
        <Link to="/">⬅️ Back to home</Link>
      </p>
    </div>
  );
};

export default AboutPage;
