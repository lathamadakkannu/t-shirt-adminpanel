import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

const ViewOrder = () => {
  const [orderDetails, setOrderDetails] = useState(null);
  const location = useLocation();
  const fallbackImage =
    "http://103.146.234.88:3001/uploads/tshirt1_20250522_104343014.jpg";

  const queryParams = new URLSearchParams(location.search);
  const orderId = queryParams.get("orderId");
  console.log("order id",orderId);
  

  useEffect(() => {
    if (orderId) {
      fetchOrderDetails(orderId);
    }
  }, [orderId]);

  const fetchOrderDetails = async (id) => {
    try {
      const response = await axios.get(`http://103.146.234.88:3001/api/Order/OrderBy/${id}`);
      
      // Check if response is valid JSON before using it
      if (response && response.data) {
        setOrderDetails(response.data); // Set order details if data is present
      } else {
        throw new Error('Received empty or invalid data');
      }
    } catch (error) {
      console.error('Failed to fetch order details:', error);
      // You can show a user-friendly message or handle the error gracefully
      setOrderDetails(null); // Reset or show an error state
    }
  };
  

  if (!orderDetails) return <p>Loading...</p>;

  return (
    <div className="view-order-container">
      <h2>Order Details</h2>
      <p>Order ID: {orderDetails.orderId}</p>
      <p>Grand Total: ₹{orderDetails.grandTotal}</p>
      <p>City: {orderDetails.shippingAddress.city}</p>
      <p>Date: {new Date(orderDetails.createdAt).toLocaleDateString()}</p>
      <p>Status: {orderDetails.status}</p>
      {/* Add more details as needed */}
    </div>
  );
};

export default ViewOrder;
 