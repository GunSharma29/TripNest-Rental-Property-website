import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TripNest from "./TripNest";
import Login from "./login";
import Signup from "./signup";
import ContactUs from "./contactus";
import AboutUs from "./aboutus";
import Home from "./TripNest";
import BookNow from "./booknow";

import "./HomePage.css";
import "./login.css";
import "./signup.css";
import "./contactus.css";
import "./aboutus.css";
import "./booknow.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TripNest />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/TripNest" element={<Home />} />
        <Route path="/booknow" element={<BookNow />} />
        <Route path="/book-now/:id" element={<BookNow />} />
      </Routes>
    </Router>
  );
}

export default App;
