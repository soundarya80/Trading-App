import React, { useState, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const { closeBuyWindow } = useContext(GeneralContext);

  const estimatedTotal = (stockQuantity * stockPrice).toFixed(2);

  const handleBuyClick = async () => {
    try {
      await axios.post(
        "https://tradingapp-backend-5z66.onrender.com/newOrder",
        {
          name: uid,
          qty: stockQuantity,
          price: stockPrice,
          mode: "BUY",
        },
      );
      closeBuyWindow();
    } catch (err) {
      console.error("Order failed", err);
    }
  };

  const handleCancelClick = () => {
    closeBuyWindow();
  };

  return (
    <div className="container-overlay">
      <div className="buy-container" id="buy-window">
        <div className="buy-header">
          <div className="header-left">
            <h3>Buy {uid}</h3>
            <span className="qty-badge">x {stockQuantity} Qty</span>
          </div>
          <div className="market-tag">MARKET</div>
        </div>

        <div className="order-body">
          <div className="input-row">
            <div className="input-group">
              <label>Quantity</label>
              <input
                type="number"
                min="1"
                onChange={(e) => setStockQuantity(Number(e.target.value))}
                value={stockQuantity}
              />
            </div>
            <div className="input-group">
              <label>Price</label>
              <input
                type="number"
                step="0.05"
                onChange={(e) => setStockPrice(Number(e.target.value))}
                value={stockPrice}
              />
            </div>
          </div>

          <div className="info-box">
            <div className="info-row">
              <span>Margin Required</span>
              <span className="price-bold">
                ₹{estimatedTotal > 0 ? estimatedTotal : "0.00"}
              </span>
            </div>
          </div>
        </div>

        <div className="action-footer">
          <button
            type="button"
            className="btn-cancel"
            onClick={handleCancelClick}
          >
            Cancel
          </button>
          <button type="button" className="btn-buy" onClick={handleBuyClick}>
            Buy
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
