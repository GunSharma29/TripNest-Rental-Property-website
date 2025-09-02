import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css"; 
const TripNest = () => {
  useEffect(() => {
    console.log("TripNest component mounted");

    const logo = document.querySelector(".brand img");
    if (logo) {
      logo.addEventListener("mouseover", () => {
        logo.style.transform = "scale(1.1)";
        logo.style.transition = "0.3s";
      });
      logo.addEventListener("mouseout", () => {
        logo.style.transform = "scale(1)";
      });
    }
  }, []);

  return (
    <div className="tripnest">
     
      <nav className="navbar">
  <div className="logo-container">
    <img src="logo2.png" alt="TripNest Logo" />
    <span className="logo-text">TripNest</span>
  </div>
  <ul className="nav-links">
    <li><a href="#">Home</a></li>
    <li><Link to="/aboutus">About Us</Link></li>
    <li><Link to="/booknow">Book Now</Link></li>
    <li><Link to="/contactus">Contact Us</Link></li>
    <li><Link to="/login">SignUp/Login</Link></li>
  </ul>
</nav>

      
      <div className="background-section">
        <h1>Welcome to TripNest</h1>
        <p>Your Trusted Rental Property Partner</p>
        <a href="/about" className="about-btn">Explore More</a>
      </div>

      
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} TripNest. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default TripNest;
