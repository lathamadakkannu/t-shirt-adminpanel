import React from "react";
import VendorDelivery from "./VendorDelivery";
import CourierPickup from "./CourierPickup";
import './LogisticsAddresses.scss';

const LogisticsAddresses = () => {
  return (
    <div className="logistics-addresses">
      <div className="logistics-addresses-container">
        <div className="logistics-addresses-head">
          <h2>Logistics Addresses</h2>
        </div>
        <div className="logistics-addresses-content">
          <VendorDelivery />
          <CourierPickup />
        </div>
      </div>
    </div>
  );
};

export default LogisticsAddresses;
