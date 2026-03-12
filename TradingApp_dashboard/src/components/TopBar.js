import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import "./TopBar.css";

const TopBar = () => {
  const location = useLocation();

  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await axios.get(
        "https://tradingapp-backend-5z66.onrender.com/protected",
        {
          withCredentials: true,
        },
      );
      setUsername(res.data.user.name);
    } catch (error) {
      window.location.href = "https://trading-app-seven-eta.vercel.app/";
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(
        `https://tradingapp-backend-5z66.onrender.com/logout`,
        {},
        { withCredentials: true },
      );
      window.location.href = "https://trading-app-seven-eta.vercel.app/";
    } catch (error) {
      alert("Logout failed");
    }
  };
  const menuItems = [
    { name: "Dashboard", path: "/" },
    { name: "Orders", path: "/orders" },
    { name: "Holdings", path: "/holdings" },
    { name: "Positions", path: "/positions" },
    { name: "Funds", path: "/funds" },
    { name: "Portfolio", path: "/port" },
  ];

  return (
    <div className="topbar-container">
      <div className="indices-container">
        <div className="index-box">
          <div>
            <p className="index-title">NIFTY 50</p>
            <p className="index-value up">22,145.60</p>
          </div>
          <div className="index-change up">
            +120.45 <span>(+0.54%)</span>
          </div>
        </div>

        <div className="index-box">
          <div>
            <p className="index-title">SENSEX</p>
            <p className="index-value down">73,210.45</p>
          </div>
          <div className="index-change down">
            -85.20 <span>(-0.11%)</span>
          </div>
        </div>
      </div>
      <div id="menu-container">
        <div className="logo">
          <img src="logo.png" alt="logo" />
        </div>

        <div
          className="hamburger"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          ☰
        </div>

        <div className={`menus ${isMobileOpen ? "open" : ""}`}>
          <ul>
            {menuItems.map((item, index) => (
              <li key={index}>
                <Link to={item.path}>
                  <span
                    className={
                      location.pathname === item.path
                        ? "menu-item active"
                        : "menu-item"
                    }
                  >
                    {item.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div
            className="profile"
            onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
          >
            <div className="avatar">
              {username ? username.charAt(0).toUpperCase() : "U"}
            </div>

            <span className="username">{username || "User"}</span>

            {isProfileDropdownOpen && (
              <div className="dropdown">
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
