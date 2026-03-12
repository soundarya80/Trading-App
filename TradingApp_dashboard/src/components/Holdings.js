import React, { useState, useEffect } from "react";
import axios from "axios";
import { VerticalGraph } from "./VerticalGraph";
import "./Holdings.css";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);

  useEffect(() => {
    axios
      .get("https://tradingapp-backend-5z66.onrender.com/allHoldings")
      .then((res) => {
        setAllHoldings(res.data);
      })
      .catch(() => {
        console.log("Error loading holdings");
      });
  }, []);

  const totalInvestment = allHoldings.reduce(
    (acc, stock) => acc + stock.avg * stock.qty,
    0,
  );

  const totalCurrentValue = allHoldings.reduce(
    (acc, stock) => acc + stock.price * stock.qty,
    0,
  );

  const totalPL = totalCurrentValue - totalInvestment;
  const plPercent = ((totalPL / totalInvestment) * 100 || 0).toFixed(2);
  const isProfitOverall = totalPL >= 0;
  const labels = allHoldings.map((stock) => stock.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Current Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "#2962ff",
        borderRadius: 6,
      },
    ],
  };

  return (
    <div className="holdings-page">
      <h3 className="page-title">Holdings ({allHoldings.length})</h3>
      <div className="holdings-card">
        <div className="table-wrapper">
          <table className="holdings-table">
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Qty</th>
                <th>Avg Cost</th>
                <th>LTP</th>
                <th>Cur Value</th>
                <th>P&L</th>
                <th>Net Chg</th>
                <th>Day Chg</th>
              </tr>
            </thead>

            <tbody>
              {allHoldings.map((stock, index) => {
                const curValue = stock.price * stock.qty;
                const pl = curValue - stock.avg * stock.qty;
                const isProfit = pl >= 0;

                return (
                  <tr key={index}>
                    <td className="stock-name">{stock.name}</td>
                    <td>{stock.qty}</td>
                    <td>₹{stock.avg.toFixed(2)}</td>
                    <td>₹{stock.price.toFixed(2)}</td>
                    <td>₹{curValue.toFixed(2)}</td>

                    <td className={isProfit ? "profit" : "loss"}>
                      ₹{pl.toFixed(2)}
                    </td>

                    <td className={isProfit ? "profit" : "loss"}>
                      {stock.net}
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
      <div className="summary-grid">
        <div className="summary-box">
          <h5>₹{totalInvestment.toFixed(2)}</h5>
          <p>Total Investment</p>
        </div>

        <div className="summary-box">
          <h5>₹{totalCurrentValue.toFixed(2)}</h5>
          <p>Current Value</p>
        </div>

        <div className="summary-box">
          <h5 className={isProfitOverall ? "profit" : "loss"}>
            ₹{totalPL.toFixed(2)} ({plPercent}%)
          </h5>
          <p>Total P&L</p>
        </div>
      </div>
      <div className="graph-card">
        <VerticalGraph data={data} />
      </div>
    </div>
  );
};

export default Holdings;
