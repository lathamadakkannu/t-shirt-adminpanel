import React, { useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaSearch, FaRegTrashAlt, FaEdit } from "react-icons/fa";
import Pagination from "../../utils/Pagination";

const InventoryManagement = () => {
  const productPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);

  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Sample data
  const [productData, setProductData] = useState(
     Array.from({ length: 20 }, (_, index) => ({
       id: `ABCD${index + 1}`,
       category: `Category ${index + 1}`,
       name: `Product ${index + 1}`,
       status: index % 2 === 0 ? "Active" : "Inactive",
     }))
   );
   
  const pageCount = Math.ceil(productData.length / productPerPage);

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * productPerPage;
    const endIndex = startIndex + productPerPage;
    return productData.slice(startIndex, endIndex);
  };

  const currentPageData = getCurrentPageBlocks();

  const handleDelete = async () => {
    try {
      if (deleteId) {

        setProductData((prev) => prev.filter((data) => data.id !== deleteId));
        setIsViewModalOpen(false);
        setDeleteId(null);
      }
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };

  const handleDeleteIconClick = (id) => {
    setDeleteId(id);
    setIsViewModalOpen(true);
  };

  const resetDeleteModal = () => {
    setDeleteId(null);
    setIsViewModalOpen(false);
  };

  return (
    <div className="mainpage">
      <div className="mainpage-container box-shadow">
        <div className="container-head p-15">
          <h2>Inventory Management</h2>
          <div className="btns">
            <span className="add-btn">
              <IoIosAddCircleOutline />
              <p>Add Inventory </p>
            </span>
          </div>
        </div>
        <div className="table-filters">
          <div className="search-filter">
            <label htmlFor="searchName">
              <FaSearch />
            </label>
            <input
              type="text"
              id="searchName"
              placeholder="Search Inventory  Names"
            />
          </div>
        </div>
        <div className="houseState-content" style={{ overflowX: "auto" }}>
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Product ID </th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Stock Level</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {currentPageData.map((product, index) => (
                  <tr key={index}>
                    <td className="text-left">{product.id}</td>
                    <td className="text-left">{product.category}</td>
                    <td className="text-left">{product.name}</td>
                    <td className="text-center">
                      <p className={product.status.toLowerCase()}>
                        {product.status}
                      </p>
                    </td>
                    <td className="text-center">
                      <div className="action-btn">
                        <span className="btn edit-btn">
                          <FaEdit />
                        </span>
                        <span className="btn delete-btn">
                          <FaRegTrashAlt   onClick={() => handleDeleteIconClick(product.id)}/>
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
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
      {isViewModalOpen && (
        <div className="screen">
          <div className="screen-container delete-popup">
            <h3>Confirm Deletion</h3>
            <p className="dlt-content">Are you sure you want to delete?</p>
            <button className="delete btn" onClick={handleDelete}>
              Yes, Delete
            </button>
            <button className="btn-cancel" onClick={resetDeleteModal}>
              No, Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryManagement;
