import React, { useState, useEffect } from "react";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import Pagination from "../../utils/Pagination";
import { useNavigate } from "react-router-dom";
import { getAllOrders, getAllOrderStatuses, getFilteredOrders, getUsersByRole } from "../../services/api";
import { FaSearch} from "react-icons/fa";
import Loading from "../../components/Loading/Loading";

const OrderManagement = () => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  const [orders, setOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const productPerPage = 10;
  const [loading, setLoading] = useState(false);

  const [statusFilter, setStatusFilter] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [statusOptions, setStatusOptions] = useState([]);

  const fetchOrders = async (filters) => {
  setLoading(true);
  try {
    const response = await getFilteredOrders(filters);
    setOrders(response.data || []);
  } catch (error) {
    console.error("Failed to fetch orders:", error);
  } finally {
    setLoading(false);
  }
  };


   useEffect(() => {
    fetchOrders();
  }, []);


  useEffect(() => {
    const fetchStatuses = async () => {
      try {
        const response = await getAllOrderStatuses();
        setStatusOptions(response.data || []);
      } catch (error) {
        console.error("Failed to fetch statuses:", error);
      }
    };

    fetchStatuses();
  }, []);


  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };

  const handleStatusFilterChange = (e) => setStatusFilter(e.target.value);
  const handleStartDateChange = (e) => setStartDate(e.target.value);
  const handleEndDateChange = (e) => setEndDate(e.target.value);


  //   useEffect(() => {
  //   fetchOrders();
  // }, [ statusFilter, startDate, endDate]);

  function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); 
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }

  const filteredOrders = orders.filter((order) =>
    order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) 
  );

  const handleViewOrder = (id) => {
    navigate(`/main/ViewOrder/${id}`);
  };

  const handleApplyFilters = () => {
    setCurrentPage(0);
    const filters = {
      userId: 0,
      statusId: statusFilter || null,
      startDate: startDate ? new Date(startDate).toISOString() : null,
      endDate: endDate ? new Date(endDate).toISOString() : null,
    };
    fetchOrders(filters);
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setStatusFilter("");
    setStartDate("");
    setEndDate("");
    setCurrentPage(0);

    const clearedFilters = {
      userId: 0,
      statusId: null,
      startDate: null,
      endDate: null,
    };
    fetchOrders(clearedFilters);
  };

  const formatStatusLabel = (statusName) => {
    if (!statusName) return "";

    // Replace underscores with spaces and capitalize each word
    return statusName
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };


  const pageCount = Math.ceil(filteredOrders.length / productPerPage);

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * productPerPage;
    const endIndex = startIndex + productPerPage;
    return filteredOrders.slice(startIndex, endIndex);
  };

  const currentPageData = getCurrentPageBlocks();

  return (
    <div className="mainpage">
      {loading && <Loading/>}
      {!loading && (
        <div className="mainpage-container box-shadow">
          <div className="container-head p-15">
            <h2>Order Management</h2>
          </div>
          <div className="table-filters">
            <div className="search-filter">
              <label htmlFor="searchName">
                <FaSearch />
              </label>
              <input
                type="text"
                id="searchName"
                placeholder="Search Order Names"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>

           <div className="dropdown-filters">
             
              <select
                value={statusFilter}
                onChange={handleStatusFilterChange}
                className="status-filter-dropdown"
              >
                <option value="">All Statuses</option>
                {statusOptions.map((status) => (
                  <option key={status.id} value={status.id}>
                    {/* {status.statusName} */}
                     {formatStatusLabel(status.statusName)}
                  </option>
                ))}
              </select>

              <div className="filter-date ">
                
                <input
                  type="date"
                  value={startDate}
                  className="f-date"
                  onChange={handleStartDateChange}
                />
              </div>

              <div className="filter-date ">
                <input
                  type="date"
                  value={endDate}
                  min={startDate}
                  className="f-date"
                  onChange={handleEndDateChange}
                />  
              </div>

              <button onClick={handleApplyFilters} className="s-btn">Search</button>
              <button onClick={handleClearFilters} className="clear-btn">Clear</button>

            </div>

          </div>

          <div className="houseState-content" style={{ overflowX: "auto" }}>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Order Number</th>
                    <th>Total Price (₹)</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                   {currentPageData.length > 0 ? (
                    currentPageData.map((order, index) => (
                      <tr key={index}>
                        <td className="text-left">{order.orderNumber}</td>
                        <td className="text-right">{order.totalPrice.toFixed(2)}</td>
                      
                        <td className="text-center">
                          {formatDate(order.createdAt)}
                        </td>

                        <td className="text-center">
                          <p className={order.orderStatus ? order.orderStatus.toLowerCase() : ''}>
                             {formatStatusLabel(order.orderStatus)}
                          </p>
                        </td>
                        <td className="text-center">
                          <MdOutlineRemoveRedEye
                            title="view"
                            style={{ cursor: "pointer", fontSize: "20px" }}
                            onClick={() => {
                            console.log("ORDER OBJECT:", order);
                            handleViewOrder(order.id);
                          }}
                        />
                        </td>
                      </tr>
                    ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="text-center">
                          No Orders data
                        </td>
                      </tr>
                    )}
                </tbody>
              </table>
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

export default OrderManagement;
