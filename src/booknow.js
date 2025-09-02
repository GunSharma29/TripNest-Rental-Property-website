import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import logo from "../src/logo2.png";
import "./booknow.css";

function BookNow() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    trip: "",
    date: "",
  });

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const trip = queryParams.get("trip"); 

  useEffect(() => {
    if (trip) {
      setFormData((prevState) => ({
        ...prevState,
        trip,
      }));
    }
  }, [trip]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking Confirmed for ${formData.name} on ${formData.date}!`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
    
      <nav className="navbar">
        <img src={logo} alt="TripNest Logo" className="logo" />
        <h1 className="navbar-title">TripNest</h1>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/aboutus">About Us</a></li>
          <li><a href="/book">Book Now</a></li>
          <li><a href="/contactus">Contact Us</a></li>
          <li><a href="/signup">Sign Up / Login</a></li>
        </ul>
      </nav>

      <div className="flex justify-center items-center flex-grow">
        <div className="w-full max-w-lg p-6 bg-white shadow-lg rounded-xl">
          <h2 className="text-2xl font-semibold text-center text-blue-700 mb-6">
            Book Your Stay: {formData.trip || "Select a Property"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              name="trip"
              value={formData.trip}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Your Stay</option>
              <option value="Luxury Apartment">Luxury Apartment</option>
              <option value="Villa">Villa</option>
              <option value="Cottage">Cottage</option>
              <option value="Office Space">Office Space</option>
              <option value="Mountain Cabin">Mountain Cabin</option>
              <option value="Beach House">Beach House</option>
            </select>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Confirm Booking
            </button>
          </form>
        </div>
      </div>

      <footer className="bg-blue-600 text-white py-4 text-center">
        <p>&copy; 2025 TripNest. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default BookNow;
