import React, { useState, useContext, useMemo } from "react";
import "./WatchList.css";
import GeneralContext from "./GeneralContext";
import { Tooltip, Grow } from "@mui/material";
import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
  Search,
} from "@mui/icons-material";

import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";
const WatchList = () => {
  const [search, setSearch] = useState("");
  const [activeStock, setActiveStock] = useState(null);

  const filteredStocks = useMemo(() => {
    return watchlist.filter((stock) =>
      stock.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  const labels = filteredStocks.map((stock) => stock.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data: filteredStocks.map((stock) => stock.price),
        backgroundColor: [
          "#2962FF",
          "#00C853",
          "#FF6D00",
          "#AA00FF",
          "#D50000",
          "#00B8D4",
        ],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <Search className="search-icon" />
        <input
          type="text"
          placeholder="Search stocks..."
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="counts">{filteredStocks.length} / 50</span>
      </div>

      <ul className="list">
        {filteredStocks.map((stock, index) => (
          <WatchListItem
            stock={stock}
            key={index}
            activeStock={activeStock}
            setActiveStock={setActiveStock}
          />
        ))}
      </ul>

      <div className="chart-container">
        <DoughnutChart data={data} />
      </div>
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock, activeStock, setActiveStock }) => {
  const isActive = activeStock === stock.name;

  return (
    <li
      className="watchlist-item"
      onClick={(e) => {
        if (!e.target.closest(".actions")) {
          setActiveStock(isActive ? null : stock.name);
        }
      }}
    >
      <div className="item-left">
        <p className={`stock-name ${stock.isDown ? "down" : "up"}`}>
          {stock.name}
        </p>
        <span className="stock-price">₹ {stock.price}</span>
      </div>

      <div className="item-right">
        <span className={`percent ${stock.isDown ? "down" : "up"}`}>
          {stock.percent}
        </span>
        {stock.isDown ? (
          <KeyboardArrowDown className="down" />
        ) : (
          <KeyboardArrowUp className="up" />
        )}
      </div>

      {isActive && <WatchListActions uid={stock.name} />}
    </li>
  );
};

const WatchListActions = ({ uid }) => {
  const generalContext = useContext(GeneralContext);

  const handleBuy = (e) => {
    e.stopPropagation();
    generalContext.openBuyWindow(uid);
  };

  return (
    <div className="actions">
      <Tooltip title="Buy" arrow TransitionComponent={Grow}>
        <button className="buy-btn" onClick={handleBuy}>
          Buy
        </button>
      </Tooltip>

      <Tooltip title="Sell" arrow TransitionComponent={Grow}>
        <button className="sell-btn" onClick={(e) => e.stopPropagation()}>
          Sell
        </button>
      </Tooltip>

      <Tooltip title="Analytics" arrow TransitionComponent={Grow}>
        <button className="icon-btn" onClick={(e) => e.stopPropagation()}>
          <BarChartOutlined />
        </button>
      </Tooltip>

      <Tooltip title="More" arrow TransitionComponent={Grow}>
        <button className="icon-btn" onClick={(e) => e.stopPropagation()}>
          <MoreHoriz />
        </button>
      </Tooltip>
    </div>
  );
};
