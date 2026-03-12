import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Summary.css";

const Summary = () => {
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await axios.get(
        `https://tradingapp-backend-5z66.onrender.com/protected`,
        {
          withCredentials: true,
        },
      );

      if (res.data && res.data.user && res.data.user.name) {
        const fullName = res.data.user.name;
        const firstName = fullName.split(" ")[0];
        setFirstName(firstName);
      } else {
        setFirstName("User");
      }
    } catch (error) {
      console.log("User not logged in or token expired:", error.message);

      window.location.href = "https://trading-app-seven-eta.vercel.app/";
    }
  };
  return (
    <div className="summary-container">
      <div className="summary-header">
        <h1>Hi, {firstName || "User"} 👋</h1>
      </div>
      <div className="summary-card">
        <div className="card-title">Equity</div>

        <div className="card-content">
          <div className="primary">
            <h2>₹3,740</h2>
            <p>Margin Available</p>
          </div>

          <div className="vertical-divider"></div>

          <div className="secondary">
            <p>
              Margins Used <span>₹0</span>
            </p>
            <p>
              Opening Balance <span>₹3,740</span>
            </p>
          </div>
        </div>
      </div>
      <div className="summary-card">
        <div className="card-title">Holdings (13)</div>

        <div className="card-content">
          <div className="primary">
            <h2 className="profit">
              ₹1,550 <small>+5.20%</small>
            </h2>
            <p>Total P&L</p>
          </div>

          <div className="vertical-divider"></div>

          <div className="secondary">
            <p>
              Current Value <span>₹31,430</span>
            </p>
            <p>
              Investment <span>₹29,880</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;
