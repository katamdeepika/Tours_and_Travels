// import React from 'react';
// import './MainPage.css';
// import { Link } from 'react-router-dom';
// import paris from './assets/paris.jpeg';
// import dubai from './assets/dubai.jpg';
// import tajmahalImg from './assets/tajmahal.jpg';
// import heroImg from './assets/island2.jpeg'; // for hero section

// const MainPage = () => {
//   return (
//     <div>
//       <header>
//         <h1>Tours and Travels</h1>
//         <nav>
//           <Link to="/">Home</Link>
//           <Link to="/about">About</Link>
//           <Link to="/login">Login</Link>
//           <Link to="/contact">Contact</Link>
//         </nav>
//       </header>

//       <section className="hero">
//         <h2>Discover the World with Tours and Travels</h2>
//         <p>Your adventure begins here.</p>
//         <Link to="/packages" className="btn">Explore Packages</Link>
//       </section>

//       <section className="destinations">
//         <h3>Featured Destinations</h3>
//         <div className="cards">
//           <div className="card">
//             <img src="/paris.jpeg" alt="Paris" />
//             <h4>Paris</h4>
//             <p>Romantic getaways and Eiffel views.</p>
//           </div>
//           <div className="card">
//             <img src="/dubai.jpg" alt="Dubai" />
//             <h4>Dubai</h4>
//             <p>Luxury shopping and desert safaris.</p>
//           </div>
//           <div className="card">
//             <img src="/tajmahal.jpg" alt="Taj Mahal" />
//             <h4>Taj Mahal</h4>
//             <p>Relaxing beaches and rich culture.</p>
//           </div>
//         </div>
//       </section>

//       <section className="features">
//         <h3>Why Choose Us?</h3>
//         <ul>
//           <li>Best Price Guarantee</li>
//           <li>24/7 Customer Support</li>
//           <li>Certified Travel Experts</li>
//           <li>Easy & Fast Booking</li>
//         </ul>
//       </section>

//       <footer>
//         <p>Contact us: info@wanderworld.com | +91-1234567890</p>
//         <p>&copy; 2025 WanderWorld Tours. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// };

// export default MainPage;














import React from 'react';
import './MainPage.css';
import { Link } from 'react-router-dom';
import parisImg from './assets/paris.jpeg';
import dubaiImg from './assets/dubai.jpg';
import tajmahalImg from './assets/tajmahal.jpg';
import heroImg from './assets/island2.jpeg';

const MainPage = () => {
  return (
    <div>
      <header>
        {/* ... */}
        <h1>Tours and Travels</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/login">Login</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <section
        className="hero"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        {/* ... */}
        <h2>Discover the World with Tours and Travels</h2>
        <p>Your adventure begins here.</p>
        <Link to="/packages" className="btn">Explore Packages</Link>
      </section>

      <section className="destinations">
        <h3>Featured Destinations</h3>
        <div className="cards">
          <div className="card">
            <img src={parisImg} alt="Paris" />
            <h4>Paris</h4>
            <p>Romantic getaways and Eiffel views.</p>
          </div>
          <div className="card">
            <img src={dubaiImg} alt="Dubai" />
            <h4>Dubai</h4>
            <p>Luxury shopping and desert safaris.</p>
          </div>
          <div className="card">
            <img src={tajmahalImg} alt="Taj Mahal" />
            <h4>Taj Mahal</h4>
            <p>Relaxing beaches and rich culture.</p>
          </div>
        </div>
      </section>

      {/* ...rest of your component */}
      <section className="features">
        <h3>Why Choose Us?</h3>
        <ul>
          <li>Best Price Guarantee</li>
          <li>24/7 Customer Support</li>
          <li>Certified Travel Experts</li>
          <li>Easy & Fast Booking</li>
        </ul>
      </section>

      <footer>
        <p>Contact us: info@wanderworld.com | +91-1234567890</p>
        <p>&copy; 2025 WanderWorld Tours. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default MainPage;
