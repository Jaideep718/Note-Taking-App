import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import image from "../patient/iit_logo.png";
import "./Navbar.css";

export default function Navbar({ onNavSelect }) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [active, setActive] = useState("Dashboard");

  const navigate = useNavigate();
  const handleNavClick = (page) => {
    setActive(page);
    navigate(`/${page.toLowerCase()}`);
  };
  return (
    <nav className="navbar">
      <div className="navbar-content">
        {/* Left: Logo and Name */}
        <div className="navbar-logo">
          <img src={image} alt="College Logo" className="navbar-logo-img" />
          <span className="navbar-title">IIT Dharwad</span>
        </div>

        {/* Center nav buttons */}
        <div className="navbar-links">
          {["Dashboard", "Appointment", "History"].map((item) => (
            <button
              key={item}
              className={`navbar-btn${active === item ? " active" : ""}`}
              onClick={() => handleNavClick(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Right: Student icon with dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu((prev) => !prev)}
            aria-label="Student profile"
            title="Profile"
            className="profile-btn"
          >
            <FaUserCircle className="profile-icon" />
          </button>
          {showProfileMenu && (
            <div className="profile-menu">
              <button className="profile-menu-btn">Profile</button>
              <button className="profile-menu-btn">Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
