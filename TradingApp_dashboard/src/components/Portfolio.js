import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Portfolio() {
  const [portfolio, setPortfolio] = useState({
    holdings: [],
    totalInvestment: 0,
    currentValue: 0,
    profitLoss: 0,
    profitPercent: 0,
  });

  const fetchPortfolio = async () => {
    try {
      const res = await axios.get("https://tradingapp-backend-5z66.onrender.com/portfolio");
      setPortfolio(res.data);
    } catch (error) {
      console.log("Error fetching portfolio", error);
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, []);

  return (
    <div className="container py-5 text-white min-vh-100 port">
      <h2 className="mb-4">Portfolio Summary</h2>

      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div className="card bg-primary text-white shadow-sm">
            <div className="card-body">
              <h6 className="card-title">Total Investment</h6>
              <p className="card-text fs-4">₹{portfolio.totalInvestment}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card bg-primary text-white shadow-sm">
            <div className="card-body">
              <h6 className="card-title">Current Value</h6>
              <p className="card-text fs-4">₹{portfolio.currentValue}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div
            className={`card shadow-sm ${
              portfolio.profitLoss >= 0 ? "bg-success" : "bg-danger"
            } text-white`}
          >
            <div className="card-body">
              <h6 className="card-title">Profit / Loss</h6>
              <p className="card-text fs-4">
                ₹{portfolio.profitLoss} ({portfolio.profitPercent}%)
              </p>
            </div>
          </div>
        </div>
      </div>

      <h3 className="mb-3">Holdings Details</h3>
      <div className="table-responsive">
        <table className="table table-dark table-striped table-hover align-middle">
          <thead className="table-primary text-dark">
            <tr>
              <th>Name</th>
              <th>Qty</th>
              <th>Avg Price</th>
              <th>Last Price</th>
              <th>Investment</th>
              <th>Current Value</th>
              <th>Profit/Loss</th>
            </tr>
          </thead>
          <tbody>
            {portfolio.holdings.map((h) => {
              const investment = h.qty * h.avg;
              const current = h.qty * h.price;
              const pl = current - investment;
              return (
                <tr key={h._id}>
                  <td>{h.name}</td>
                  <td>{h.qty}</td>
                  <td>{h.avg.toFixed(2)}</td>
                  <td>{h.price.toFixed(2)}</td>
                  <td>{investment.toFixed(2)}</td>
                  <td>{current.toFixed(2)}</td>
                  <td className={pl >= 0 ? "text-success" : "text-danger"}>
                    {pl.toFixed(2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
