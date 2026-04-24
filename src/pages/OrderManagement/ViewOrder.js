import React, { useEffect, useState,useRef  } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ViewOrder.scss";
import { FaArrowLeft, FaRegUser } from "react-icons/fa";
import {
  getOrderById,
  getOrderDetailsById,
  getOrderItemById,
  getOrderItemsByOrderId,
  getProductBySkuId,
} from "../../services/api";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { FaUserCircle, FaMapMarkerAlt, FaShippingFast } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import CanvasPreview from "../../utils/CanvasPreview/CanvasPreview";
import { ImCross } from "react-icons/im";
import Loading from "../../components/Loading/Loading";


const ViewOrder = () => {

  const statusOptions = [
    { label: "Order Placed", value: 1 },
    { label: "Printing", value: 2 },
    { label: "Packed", value: 3 },
    { label: "Shipped", value: 4 },
    { label: "Delivered", value: 5 },
    { label: "Cancelled", value: 6 },
  ];

  const [selectedStatusId, setSelectedStatusId] = useState("1"); 

  const fallbackImage =
    "http://103.146.234.88:3001/uploads/tshirt1_20250522_104343014.jpg";
  const [customDesign, setCustomDesign] = useState({});
  const [showModal, setShowModal] = useState(false);

  const Image_Url = "http://103.146.234.88:3001";
  console.log("Image url", Image_Url);
  
  const [selectedStatus, setSelectedStatus] = useState(statusOptions[0]);

  const { id } = useParams();
  const navigate = useNavigate();

  const pdfContentRef = useRef(null); 

  const [order, setOrder] = useState(null);
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(false);

  const [productDetails, setProductDetails] = useState(null);
  const [productDetailsMap, setProductDetailsMap] = useState({});

  useEffect(() => {
    fetchOrderDetails();
    fetchOrderUserDetails();
  }, [id]);

  const fetchOrderDetails = async () => {
    setLoading(true);
    try {
      const response = await getOrderItemsByOrderId(id);
      setOrder(response.data);
      console.log("swd", response.data);

      const skuIds = [
        ...new Set(response.data.map((item) => item.skuID_Master)),
      ];

      const productResponses = await Promise.all(
        skuIds.map((skuID) => getProductBySkuId(skuID))
      );

      const detailsMap = {};
      productResponses.forEach((res, index) => {
        const productData = res.data[0];
        setProductDetails(productData)
        if (productData) {
          detailsMap[skuIds[index]] = {
            brandName: productData.brandName || "No Brand",
             colorName: productData.colorName || "No Color",
            colorFrontImage: productData.colorFrontImage || null,
          };
        }
      });

      setProductDetailsMap(detailsMap);
    } catch (error) {
      console.error("Failed to fetch order details or product details:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const match = statusOptions.find((s) => s.value === selectedStatusId);
    if (match) setSelectedStatus(match);
  }, [selectedStatusId]);
  
  const fetchOrderUserDetails = async () => {
    setLoading(true);
    try {
      const response = await getOrderDetailsById(id);
      console.log("Order Details:", response.data);
      const data = response.data;
      setOrderData(data);
      console.log(data);

      const designRes = await fetch(
        `${process.env.REACT_APP_API_URL}/customdesigns/design/${data.customDesignId}`
      );
      if (!designRes.ok)
        throw new Error(`Failed to fetch design ${data.customDesignId}`);
      const designData = await designRes.json();
      setCustomDesign(designData);
      console.log(designData);
    } catch (error) {
      console.error("Failed to fetch order details:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading/>;
  if (!order && !orderData) return <p>No data found.</p>;

  const statusMap = {
    order_placed: { label: "Order Placed", className: "status-pending" },
    shipped: { label: "Shipped", className: "status-shipped" },
    delivered: { label: "Delivered", className: "status-delivered" },
    cancelled: { label: "Cancelled", className: "status-cancelled" },
    printing: { label: "Printing", className: "status-printing" },
    packed: { label: "Packed", className: "status-packed" },
  };

  // In your component or render method:
  const orderStatus = orderData
    ? statusMap[orderData.orderStatus?.toLowerCase()] || {
        label: orderData.orderStatus,
        className: "",
      }
    : { label: "", className: "" };


  const handleDownloadPDF = async () => {
    const input = pdfContentRef.current;
    if (!input) return;

    // Delay to ensure image loading
    await new Promise((resolve) => setTimeout(resolve, 300));

    const canvas = await html2canvas(input, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#fff",
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`order-${orderData?.orderNumber || "details"}.pdf`);
  };

  const formattedDate = orderData?.createdAt
    ? new Date(orderData.createdAt.slice(0, 23)).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  : "";

  const getDesignImageUrl = (design) => {
    if (!design) return null;

    let imageUrl = design.designImageUrl;
    try {
      const json = JSON.parse(design.designJson || "{}");
      if ((!imageUrl || imageUrl === "string") && json.objects) {
        const imageObj = json.objects.find(
          (obj) => obj.type === "image" && obj.src
        );
        if (imageObj) {
          imageUrl = imageObj.src;
        }
      }
    } catch (err) {
      console.log("Failed to parse designJson");
    }
    return imageUrl;
  };
  
  const handleStatusChange = (status) => {
    setSelectedStatus(status);
  };

  const onSubmit = async (statusObj) => {
    try {
      const res = await fetch(`http://103.146.234.88:3001/api/Order/${id}/Status/${statusObj.value}`, {
        method: "PUT",
        headers: {
          "accept": "text/plain"
        }
      });
      
      if (!res.ok) throw new Error("Failed to update order status");
  
      alert("Status updated successfully");
      setShowModal(false);
      fetchOrderUserDetails(); 
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    }
  };

  const formatStatusLabel = (statusName) => {
  if (!statusName) return "";

  return statusName
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  };

  return (
    <div className="order-details">

      <div className="view-header">
        <button 
          onClick={() => navigate('/main/OrderManagement')} 
          className="back-button"
          style={{
            border: '1px solid black',
            outline: 'none',
            background: 'transparent',
            borderRadius: '20px',
            color: '#333',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            fontSize: '16px',
            padding: '5px 12px'
          }}
        >
          <FaArrowLeft style={{ marginRight: '3px' }} />
          Go Back
        </button>

        <button onClick={handleDownloadPDF} className="download-btn">
          <FiDownload/>
          Download
        </button>

     </div>

      {!loading && (
        <div className="order-details-container" >
          <div className="view-order-head">
          <div>

            <h3>Order Number #{orderData?.orderNumber}</h3>
            <p>
              <span>Order Created</span>
              {formattedDate || "Loading..."}
            </p>
            </div>
            <button 
              className="back-button"
              onClick={() => {
                setSelectedStatusId(orderData?.orderStatusId || "1");
                setShowModal(true);
              }}
            >
              Change Status
            </button>
          </div>

     {/* === First Row === */}
<div className="order-details-row first-row">
  <div className="order-col">
    <div className="header-row">
      <h2>Customer Details</h2>
      <FaUserCircle className="header-icon" />
    </div>
    <div className="info-row">
      <span className="label">Name</span>
      <span className="value">{orderData?.userName || "N/A"}</span>
    </div>
    <div className="info-row">
      <span className="label">Phone</span>
      <span className="value">{orderData?.userMobile || "N/A"}</span>
    </div>
  </div>
  <div className="order-col">
    <div className="header-row">
      <h2>Billing Address</h2>
      <FaMapMarkerAlt className="header-icon" />
    </div>
    <div className="info-row">
      <span className="label">Address</span>
      <span className="value">
        {orderData?.billingAddressLine1 || "N/A"}
        {orderData?.billingAddressLine2 && (
          <><br />{orderData.billingAddressLine2}</>
        )}
      </span>
    </div>
    <div className="info-row">
      <span className="label">City</span>
      <span className="value">
        {orderData?.billingCity || "N/A"}
      </span>
    </div>
    <div className="info-row">
      <span className="label">State</span>
      <span className="value">
        {orderData?.billingStateName || "N/A"}
      </span>
    </div>
    <div className="info-row">
      <span className="label">Country</span>
      <span className="value">
        {orderData?.billingCountryName || "N/A"}
      </span>
    </div>
    <div className="info-row">
      <span className="label">Postal Code</span>
      <span className="value">
        {orderData?.billingPostalCode || "N/A"}
      </span>
    </div>
    <div className="info-row">
      <span className="label">Phone</span>
      <span className="value">
        {orderData?.billingUserPhone || "N/A"}
      </span>
    </div>
  </div>
  <div className="order-col">
    <div className="header-row">
      <h2>Shipping Address</h2>
      <FaShippingFast className="header-icon" />
    </div>
    <div className="info-row">
      <span className="label">Address</span>
      <span className="value">
        {orderData?.shippingAddressLine1 || "N/A"}
        {orderData?.shippingAddressLine2 && (
          <><br />{orderData.shippingAddressLine2}</>
        )}
      </span>
    </div>
    <div className="info-row">
      <span className="label">City</span>
      <span className="value">
        {orderData?.shippingCity || "N/A"}
      </span>
    </div>
    <div className="info-row">
      <span className="label">State</span>
      <span className="value">
        {orderData?.shippingStateName || "N/A"}
      </span>
    </div>
    <div className="info-row">
      <span className="label">Country</span>
      <span className="value">
        {orderData?.shippingCountryName || "N/A"}
      </span>
    </div>
    <div className="info-row">
      <span className="label">Postal Code</span>
      <span className="value">
        {orderData?.shippingPostalCode || "N/A"}
      </span>
    </div>
    <div className="info-row">
      <span className="label">Phone</span>
      <span className="value">
        {orderData?.shippingUserPhone || "N/A"}
      </span>
    </div>
  </div>
</div>

          {/* === Second Row === */}
          <div className="order-details-row second-row">
            <div className="order-col-large">
              <h2>Item Summary</h2>

              {/* Headers */}
              <div className="content-left-container headers">
                <p className="col-image">Image</p>
                <p className="col-name-price">Details</p>
                <p className="col-size">Size</p>
                <p className="col-quantity">Quantity</p>
                <p className="col-total-price">Total Price</p>
              </div>

              {order && order.length > 0 ? (
                order.map((item) => {
                  const product = productDetailsMap[item.skuID_Master] || {};
                  const brandName = product.brandName || "Unknown Brand";
                  const colorName = product.colorName || "Undefined color";
                  const colorFrontImage = product.colorFrontImage;

                  return (
                    <div className="content-left-container" key={item.id}>
                      <div className="col-image">
                        <img
                          src={
                            colorFrontImage
                              ? `https://cdn.ssactivewear.com/${colorFrontImage}`
                              : fallbackImage
                          }
                          alt="Product"
                          className="cart-image"
                        />
                      </div>

                      <div className="col-name-price">
                        <p className="sku-id">
                          SkuID Master: {item.skuID_Master}
                        </p>
                        <p>Product Name: {brandName}</p>
                      </div>

                      <div className="col-size">
                        <span>{item.size}</span>
                      </div>

                      <div className="col-quantity">
                        <span>{item.quantity}</span>
                      </div>

                      <div className="col-total-price">₹{item.totalPrice}</div>
                    </div>
                  );
                })
              ) : (
                <p>No order item details available.</p>
              )}
            </div>

            <div className="order-col-small">
              <div className="order-header">
                <h2>Order Summary</h2>
                <p className={orderStatus.className}>{orderStatus.label}</p>
              </div>

              <div className="summary-left">
                <p>Subtotal</p>
                {/* <p>₹{(order.totalPrice - 150).toFixed(2)}</p> */}
              </div>
              <div className="summary-left">
                <p>Tax</p>
                {/* <p>₹100</p> */}
              </div>
              <div className="summary-left">
                <p>Shipping</p>
                <p>₹{orderData?.deliveryFees}</p>

              </div>
              <div className="summary-left">
                <b>Total</b>
                <p>₹{orderData?.totalPrice}</p>

              </div>
            </div>
          </div>

          <div className="order-details-row third-row">
            <div className="order-col-small">
              <div className="order-header">
                <h2>Order Summary</h2>
                <p className={orderStatus.className}>{orderStatus.label}</p>
              </div>

              <div className="summary-left">
                <p>Subtotal</p>
                {/* <p>₹{(order.totalPrice - 150).toFixed(2)}</p> */}
              </div>
              <div className="summary-left">
                <p>Tax</p>
                {/* <p>₹100</p> */}
              </div>
              <div className="summary-left">
                <p>Shipping</p>
                {/* <p>₹50</p> */}
              </div>
              <div className="summary-left">
                <b>Total</b>
                {/* <p>₹{order.totalPrice}</p> */}
              </div>
            </div>
          </div>
          <div className="order-details-row fourth-row">
        
            {/* <CanvasPreview designJson={customDesign.designJson} /> */}

            <CanvasPreview designJson={customDesign.designJson} productDetails={productDetails}/>
             
          </div>
        </div>
      )}

      {showModal && (
        <div className="screen">
          <div className="screen-container">
            <div className="add-form-head">
            <h3>Change Order Status</h3>

              <span className="close-icon" onClick={() => setShowModal(false)}>
                <ImCross />
              </span>
            </div>
            <div className="add-forms">
            <div className="status-options">
          
            {statusOptions.map((status) => (
            <label
              key={status.value}
              className={`status-option ${
                selectedStatus.value === status.value ? "active" : ""
              }`}
            >
              <input
                type="radio"
                name="status"
                checked={selectedStatus.value === status.value}
                onChange={() => handleStatusChange(status)}
              />
              {status.label}
            </label>
          ))}
 
          </div>
            <div className="btn-container">
              <div className="addforbtns">
                  <button className="btn-cancel"  onClick={() => setShowModal(false)} >
                    cancel
                  </button>

                  <button className="btn" onClick={() => onSubmit(selectedStatus)}>
                    Save
                  </button>

                </div>
              </div>
            </div>
          </div>
        </div>

      )}

      {/* PDF  Generator*/}
      
      <div style={{ position: "absolute", left: "-9999px", top: "0" }}>
        <div
          ref={pdfContentRef}
          style={{
            padding: "40px",
            width: "800px",
            fontFamily: "Arial, sans-serif",
            backgroundColor: "#fff",
            // border: "1px solid #ccc",
            boxSizing: "border-box",
          }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "40px" }}>Order Invoice</h2>

          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
            <div>
              <p><strong>Order No :</strong> #{orderData?.orderNumber}</p>
              <p style={{ paddingTop: "3px" }}><strong>Date :</strong> {formattedDate}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p><strong>Payment Status :</strong> {formatStatusLabel(orderData?.paymentStatus)}</p>
              <p style={{ paddingTop: "3px" }}><strong>Order Status :</strong> {formatStatusLabel(orderData?.orderStatus)}</p>
            </div>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <h3 style={{ paddingBottom: "5px" }}>Customer Info :</h3>
            <p style={{ paddingTop: "2px" }}><strong>Name :</strong> {orderData?.userName}</p>
            <p style={{ paddingTop: "2px" }}><strong>Phone :</strong> {orderData?.userMobile}</p>
          </div>

          <div style={{ marginBottom: "20px" ,display: "flex", justifyContent: "space-between", gap: "40px"}}>
            <div style={{ paddingBottom: "20px",flex: 1 }}>
              <h3 style={{ paddingBottom: "5px" }}>Shipping Address :</h3>
              <p style={{paddingTop: "2px" }}>{orderData?.shippingAddressLine1}</p>
              <p style={{paddingTop: "2px" }}>{orderData?.shippingCity}</p>
               <p style={{paddingTop: "2px" }}>{orderData?.shippingState}</p>
              <p style={{paddingTop: "2px" }}>{orderData?.shippingCountry}</p>
            </div>

            <div style={{  paddingBottom: "20px"  }}>
              <h3 style={{ paddingBottom: "5px",flex: 1 }}>Billing Address :</h3>
              <p style={{paddingTop: "2px" }}>{orderData?.billingAddressLine1}</p>
              <p style={{paddingTop: "2px" }}>{orderData?.billingCity}</p>
              <p style={{paddingTop: "2px" }}>{orderData?.billingState}</p>
              <p style={{paddingTop: "2px" }}>{orderData?.billingCountry}</p>
            </div>
          </div>

          <div>
            <h3 style={{paddingBottom: "5px" }}>Items</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
              <thead style={{ backgroundColor: "#f2f2f2" }}>
                <tr>
                  <th style={{ border: "1px solid #ccc", padding: "10px", textAlign: "left" }}>Product Name</th>
                  <th style={{ border: "1px solid #ccc", padding: "10px", textAlign: "left" }}>Color</th>
                  <th style={{ border: "1px solid #ccc", padding: "10px", textAlign: "left" }}>Size</th>
                  <th style={{ border: "1px solid #ccc", padding: "10px", textAlign: "left" }}>Quantity</th>
                  <th style={{ border: "1px solid #ccc", padding: "10px", textAlign: "left" }}>Total</th>
                </tr>
              </thead>
              <tbody>
                 {order && order.length > 0 ? (
                  <>
                  {order?.map((item, index) => {
                  const product = productDetailsMap[item.skuID_Master] || {};
                  return (
                    <tr key={index}>
                      <td style={{ border: "1px solid #ccc", padding: "10px" }}>{product.brandName || "N/A"}</td>
                      <td style={{ border: "1px solid #ccc", padding: "10px" }}>{product.colorName || "N/A"}</td>
                      <td style={{ border: "1px solid #ccc", padding: "10px" }}>{item.size}</td>
                      <td style={{ border: "1px solid #ccc", padding: "10px" }}>{item.quantity}</td>
                      <td style={{ border: "1px solid #ccc", padding: "10px" }}>₹{item.totalPrice}</td>
                    </tr>
                  );
                    })}
                    {/* Total Price Row */}
                    <tr>
                      <td colSpan="4" style={{ border: "1px solid #ccc", padding: "10px", textAlign: "right", fontWeight: "bold" }}>Total Amount:</td>
                      <td style={{ border: "1px solid #ccc",  padding: "10px", fontWeight: "bold" }}>₹{orderData?.totalPrice}</td>
                    </tr>
                     </>
                    ) : (
                      <tr>
                        <td colSpan="5" style={{ border: "1px solid #ccc", padding: "10px", textAlign: "center" }}>
                          No items available
                        </td>
                      </tr>
                    )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ViewOrder;
