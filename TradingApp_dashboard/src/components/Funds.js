import React, { useState } from "react";
import { Link } from "react-router-dom";

const Funds = () => {
  const [fundData] = useState({
    availableMargin: 4043.1,
    usedMargin: 3757.3,
    availableCash: 4043.1,
    openingBalance: 3736.4,
    payin: 4064.0,
    span: 0.0,
    deliveryMargin: 0.0,
    exposure: 0.0,
    optionsPremium: 0.0,
    collateralLiquid: 0.0,
    collateralEquity: 0.0,
  });

  const totalCollateral = fundData.collateralLiquid + fundData.collateralEquity;

  return (
    <div className="container-fluid mt-4">
      <div className="port text-light p-4 rounded-4 border-0 mb-4">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p className="mb-2 mb-md-0 text-light">
            Instant, zero-cost fund transfers with UPI
          </p>

          <div>
            <Link to="/add-funds" className="btn btn-success me-2 px-4">
              Add Funds
            </Link>
            <Link to="/withdraw" className="btn btn-primary px-4">
              Withdraw
            </Link>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="port text-light p-4 rounded-4 sborder-0">
            <h4 className="mb-4 fw-bold">Equity</h4>

            <div className="row gy-3">
              <FundItem
                title="Available Margin"
                value={fundData.availableMargin}
                highlight
              />
              <FundItem title="Used Margin" value={fundData.usedMargin} />
              <FundItem title="Available Cash" value={fundData.availableCash} />

              <hr className="border-secondary my-3" />

              <FundItem
                title="Opening Balance"
                value={fundData.openingBalance}
              />
              <FundItem title="Payin" value={fundData.payin} />
              <FundItem title="SPAN" value={fundData.span} />
              <FundItem
                title="Delivery Margin"
                value={fundData.deliveryMargin}
              />
              <FundItem title="Exposure" value={fundData.exposure} />
              <FundItem
                title="Options Premium"
                value={fundData.optionsPremium}
              />

              <hr className="border-secondary my-3" />

              <FundItem
                title="Collateral (Liquid Funds)"
                value={fundData.collateralLiquid}
              />
              <FundItem
                title="Collateral (Equity)"
                value={fundData.collateralEquity}
              />
              <FundItem
                title="Total Collateral"
                value={totalCollateral}
                strong
              />
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className=" text-light p-4 rounded-4 port border-0 h-100 text-center d-flex justify-content-center">
            <div>
              <h4 className="fw-bold mb-3">Commodity</h4>
              <p className="text-secondary">
                You don't have a commodity account
              </p>
              <Link to="/open-commodity" className="btn btn-primary px-4">
                Open Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const FundItem = ({ title, value, highlight, strong }) => {
  return (
    <div className="col-12 d-flex justify-content-between align-items-center border-bottom border-secondary pb-2">
      <p className="mb-0 text-secondary">{title}</p>
      <p
        className={`mb-0 ${
          highlight ? "text-success fw-bold fs-5" : ""
        } ${strong ? "fw-bold fs-5" : ""}`}
      >
        ₹ {value.toFixed(2)}
      </p>
    </div>
  );
};

export default Funds;
