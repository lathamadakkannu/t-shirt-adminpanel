import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCustomDesignsByUserId, getOrdersByUserId, getUserById, getUserShippingAddressesByUserId } from "../../services/api";
import { PiAddressBookLight } from "react-icons/pi";
import Pagination from "../../utils/Pagination";
import Loading from "../../components/Loading/Loading";

const CustomerDetails = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [designs, setDesign] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("designs"); 
  const [orders, setOrders] = useState([]); 

  const [addresses, setAddresses] = useState([]);

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        setLoading(true);
        const response = await getUserById(id);
        setCustomer(response.data);
        console.log("User Id",response.data.id);

        //const designResponse = await getCustomDesignsByUserId(response.data.id);
        const designResponse = await getCustomDesignsByUserId(1);
        setDesign(designResponse.data);
        console.log("Design response id",response.data.id);

        //const orderResponse = await getOrdersByUserId(response.data.id);
        const orderResponse = await getOrdersByUserId(1);
        setOrders(orderResponse.data);
        console.log("Order response id",response.data.id);

        console.log("Order Details ",orderResponse.data);

        //const addressResponse = await getUserShippingAddressesByUserId(response.data.id);
        const addressResponse = await getUserShippingAddressesByUserId(1);
        setAddresses(addressResponse.data);
        console.log("Address response:", addressResponse.data);
        
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchCustomer();
  }, [id]);

  const [currentPage, setCurrentPage] = useState(0);
  const productPerPage = 12;

useEffect(() => {
  setCurrentPage(0);
}, [activeTab]);


const getPaginatedData = () => {
  const startIndex = currentPage * productPerPage;
  const endIndex = startIndex + productPerPage;

  let activeData = [];
  if (activeTab === "designs") activeData = designs;
  if (activeTab === "orders") activeData = orders;
  if (activeTab === "address") activeData = addresses;

  const pageCount = Math.ceil(activeData.length / productPerPage);
  const paginatedData = activeData.slice(startIndex, endIndex);

  return { pageCount, paginatedData };
};

const { pageCount, paginatedData } = getPaginatedData();


const getDesignImageUrl = (design) => {
  let imageUrl = design.designImageUrl;
  try {
    const json = JSON.parse(design.designJson);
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


  return (
    <div className="mainpage">
      {loading && <Loading />}
      {!loading && (
        <div className="mainpage-container box-shadow">
          <div className="customer-details">
            <div className="customer-details-container">
              <h1>Customer Details</h1>

              {error && <p style={{ color: "red" }}>{error}</p>}

               {customer && (
                <div className="customer-details-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Name:</label>
                      <input type="text" value={customer.name} readOnly />
                    </div>
                    <div className="form-group">
                      <label>Email:</label>
                      <input type="text" value={customer.emailId} readOnly />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Mobile:</label>
                      <input type="text" value={customer.mobileNo} readOnly />
                    </div>
                    <div className="form-group empty-group" />
                  </div>
                </div>
              )}

              {/* Tab headers */}
              <div className="tabs-container">
                <button
                  className={`tab-button ${activeTab === "designs" ? "active" : ""}`}
                  onClick={() => setActiveTab("designs")}
                >
                  Custom Designs
                </button>
                <button
                  className={`tab-button ${activeTab === "orders" ? "active" : ""}`}
                  onClick={() => setActiveTab("orders")}
                >
                  Order Details
                </button>
                  <button
                  className={`tab-button ${activeTab === "address" ? "active" : ""}`}
                  onClick={() => setActiveTab("address")}
                >
                  Address
                </button>
              </div>

              <div className="tab-content">
                {activeTab === "designs" && (
                  <>
                    <h2 className="tab-title">All Custom Designs</h2>
                    {designs.length > 0 ? (
                      <div className="card-list">
                       {paginatedData.map((design) => {
                          const imageUrl = getDesignImageUrl(design);

                          return (
                            <div className="card" key={design.id}>
                              <div className="card-img">
                                <span className="img-head">Design:{design.id}</span>
                                {imageUrl && imageUrl !== "string" ? (
                                  <img
                                    src={imageUrl}
                                    alt={`Design ${design.id}`}
                                    onError={(e) => (e.currentTarget.style.display = "none")}
                                  />
                                ) : (
                                  <span>No image available</span>
                                )}
                              </div>
                            </div>
                          );
                        })}

                      </div>
                    ) : (
                      <p className="no-data">No design data found.</p>
                    )}
                  </>
                )}

                {activeTab === "orders" && (
                  <>
                    <h2 className="tab-title">Order Details</h2>
                    {orders && orders.length > 0 ? (

                     <div className="card-list-container">
                      {paginatedData.map((order) => (
                        <div className="cards" key={order.id}>
                          <div className="card-header">
                            <div>{order.orderNumber}</div>
                            <div className={`status ${order.orderStatus.toLowerCase()}`}>
                              {order.orderStatus}
                            </div>
                          </div>

                          <div className="card-body">
                            <p><span>Payment Status:</span> {order.paymentStatus}</p>
                            <p>
                            <span>Order Date:</span>{' '}
                            {new Date(order.createdAt).toLocaleDateString('en-GB')}
                          </p>
                            {/* <p><span>Shipping To:</span> {order.name}</p> */}
                          </div>

                          <div className="card-footer">
                            <div className="price">Price: ₹{order.totalPrice}</div>
                          
                          </div>
                        </div>
                      ))}
                    </div>

                    ) : (
                      <p className="no-data">No order data found.</p>
                    )}
                  </>
                )}

                {activeTab === "address" && (
                  <>
                    <h2 className="tab-title">Address Details</h2>
                    {addresses && addresses.length > 0 ? (
                       <div className="address-card-container">
                        {paginatedData.map((address) => (
                          <div className="cards" key={address.id}>
                            <div className="card-address-head">
                               {/* <PiAddressBookLight /> */}
                               <h4>Shipping Address</h4>
                             
                            </div>
                           
                           <div className="card-address-body">
                              <div className="address-text">
                                <p>Name</p>
                                <p> {address.userName}</p>

                              </div>
                            <div className="address-text">
                              <p>Address</p>
                              <p> {address.addressLine1}</p>
                            </div>
                            <div className="address-text">
                              <p>Phone Number</p>
                                <p> {address.phone}</p>
                            </div>
                            <div className="address-text">
                              <p>City</p> 
                                <p>{address.city}</p>
                            </div>
                            <div className="address-text">
                              <p>Postal Code</p>
                               <p> {address.postalCode}</p>
                            </div>
                           
                           </div>
                        
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="no-data">No address data found.</p>
                    )}
                  </>
                )}
              </div>

            </div>
            <Pagination
                pageCount={pageCount}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              />
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDetails;
