import React from 'react';
import { Link } from 'react-router-dom';

const properties = [
  { id: 1, name: 'Luxury Villa', image: 'villas.png' },
  { id: 2, name: 'Modern Apartment', image: 'apartment.jpg' },
  { id: 3, name: 'Cozy Cottage', image: 'cottage.jpg' },
  { id: 4, name: 'Mountain Cabin', image: 'mountaincabin.jpg' },
  { id: 5, name: 'Beach House', image: 'beach house.jpg' },
  { id: 6, name: 'Office Space', image: 'office.webp' }
];

const AboutUs = () => {
  return (
    <div className="about-us">
      {/* Navbar */}
      <div className="navbar">
        <div className="logo">
          <img src="logo2.png" alt="TripNest Logo" className="navbar-logo" />
          <span className="logo-text">TRIPNEST</span>
        </div>
        <div className="nav-links">
           <li><Link to="/TripNest">Home</Link></li>
              <li><Link to="/aboutus">About Us</Link></li>
              <li><Link to="/booknow">Book Now</Link></li>
              <li><Link to="/contactus">Contact Us</Link></li>
              <li><Link to="/login">SignUp/Login</Link></li>
        </div>
      </div>

     
      <div className="about-header">
        <h1>About Us</h1>
        <p>Welcome to TripNest! We provide the best rental properties for your vacation needs. Whether you're looking for a relaxing getaway or an adventure, we have the perfect place for you.</p>
      </div>

      {/* Properties Grid */}
      <div className="properties-grid">
        {properties.map(property => (
          <div key={property.id} className="property-card">
            <img src={property.image} alt={property.name} />
            <h3>{property.name}</h3>
            <Link to={`/book-now/${property.id}`} className="book-now-btn">Book Now</Link>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="footer">
        <p>&copy; 2025 TripNest. All rights reserved.</p>
      </div>
    </div>
  );
};

export default AboutUs;
