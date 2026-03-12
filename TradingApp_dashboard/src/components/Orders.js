import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("https://tradingapp-backend-5z66.onrender.com/orders");
      setOrders(res.data);
    } catch (error) {
      console.log("Error loading orders");
    }
  };

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h2>Order History</h2>
        <p>Track all your executed trades</p>
      </div>

      <div className="orders-card">
        <div className="table-wrapper">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Stock</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Mode</th>
                <th>Date</th>
                <th>Time</th>
              </tr>
            </thead>

            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-state">
                    No orders placed yet 📊
                  </td>
                </tr>
              ) : (
                orders.map((order, index) => {
                  const dateObj = new Date(order.createdAt);

                  return (
                    <tr key={index}>
                      <td style={{ fontWeight: 600 }}>{order.name}</td>
                      <td>{order.qty}</td>
                      <td className="price">₹{order.price}</td>
                      <td>
                        <span
                          className={
                            order.mode === "BUY" ? "badge-buy" : "badge-sell"
                          }
                        >
                          {order.mode}
                        </span>
                      </td>
                      <td>{dateObj.toLocaleDateString()}</td>
                      <td>{dateObj.toLocaleTimeString()}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
