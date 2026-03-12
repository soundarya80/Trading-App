import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Positions.css";

const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);

  useEffect(() => {
    axios
      .get("https://tradingapp-backend-5z66.onrender.com/allPositions")
      .then((res) => {
        setAllPositions(res.data);
      })
      .catch(() => console.log("Error loading positions"));
  }, []);

  return (
    <div className="positions-page">
      <h3 className="page-title">Positions ({allPositions.length})</h3>

      <div className="positions-card">
        <div className="table-wrapper">
          <table className="positions-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Instrument</th>
                <th>Qty</th>
                <th>Avg</th>
                <th>LTP</th>
                <th>P&L</th>
                <th>Day Chg</th>
              </tr>
            </thead>

            <tbody>
              {allPositions.map((stock, index) => {
                const curValue = stock.price * stock.qty;
                const pnl = curValue - stock.avg * stock.qty;
                const isProfit = pnl >= 0;

                return (
                  <tr key={index}>
                    <td>{stock.product}</td>
                    <td className="stock-name">{stock.name}</td>
                    <td>{stock.qty}</td>
                    <td>₹{stock.avg.toFixed(2)}</td>
                    <td>₹{stock.price.toFixed(2)}</td>

                    <td className={isProfit ? "profit" : "loss"}>
                      ₹{pnl.toFixed(2)}
                    </td>

                    <td className={stock.isLoss ? "loss" : "profit"}>
                      {stock.day}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Positions;
