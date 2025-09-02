import React, { useState } from "react";
import "./contactus.css";
import logo from "../src/logo2.png"; 
import { Link } from 'react-router-dom';

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Name:", name, "Email:", email, "Message:", message);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="contact-page">
      {/* ✅ Navigation Bar (Matching Homepage) */}
      <nav className="navbar">
        <div className="navbar-container">
          {/* ✅ Logo with "TripNest" below */}
          <div className="navbar-logo">
            <img src={logo} alt="TripNest Logo" className="logo-image" /> {/* Logo */}
            <span className="logo-text">TripNest</span> {/* "TripNest" text below */}
          </div>
          <ul className="navbar-menu">
          <li><Link to="/TripNest">Home</Link></li>
              <li><Link to="/aboutus">About Us</Link></li>
              <li><Link to="/booknow">Book Now</Link></li>
              <li><Link to="/contactus">Contact Us</Link></li>
              <li><Link to="/login">SignUp/Login</Link></li>
          </ul>
        </div>
      </nav>

      {/* ✅ Contact Us Content */}
      <div className="contact-content">
        <h1 className="contact-heading">Contact Us</h1> {/* ✅ White text */}
        <p className="contact-text">We'd love to hear from you! Fill out the form below and we'll get back to you as soon as possible.</p>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
          </div>
          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type your message here..." />
          </div>
          <button type="submit" className="contact-button">Send Message</button>
        </form>
      </div>

      {/* ✅ Footer (Text in White) */}
      <footer className="footer">
        <p>&copy; 2025 TripNest. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Contact;
