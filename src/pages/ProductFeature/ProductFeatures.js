import React, { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaSearch, FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { RiSortAlphabetAsc, RiSortAlphabetDesc } from "react-icons/ri";
import Pagination from "../../utils/Pagination";
import Form1Modal from "../../utils/Forms/Form1Modal";
import {
  getAllProductFeatures,
  createProductFeatures,
  //fetchProductFeaturesById,
  updateProductFeatures,
  deleteProductFeatures,
} from "../../services/api";

const ProductFeatures = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [productFeaturesData, setProductFeaturesData] = useState([]);

  const [currentProductFeature, setCurrentProductFeature] = useState({
    id: 0,
    name: "",
    activeStatus: true,
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const productFeaturesPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);

  const fetchProductFeaturesData = async () => {
    setLoading(true);
    try {
      const response = await getAllProductFeatures();
      setProductFeaturesData(response.data);
    } catch (error) {
      console.error("Error fetching project features:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductFeaturesData();
  }, []);

  const toggleModal = (productFeature = null, edit = false, del = false) => {
    setIsModalOpen(!isModalOpen);
    setIsEdit(edit);
    setIsDelete(del);
    setCurrentProductFeature(
      productFeature || {
        id: 0,
        name: "",
        activeStatus: true, 
      }
    );
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };

  const handleSortByName = () => setSortAscending(!sortAscending);

  const filteredProductFeatures = productFeaturesData
    .filter((productFeature) =>
      productFeature.name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortAscending
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  const pageCount = Math.ceil(
    filteredProductFeatures.length / productFeaturesPerPage
  );

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * productFeaturesPerPage;
    const endIndex = startIndex + productFeaturesPerPage;
    return filteredProductFeatures.slice(startIndex, endIndex);
  };

  const handleFormSubmit = async (data) => {
    console.log("handleSubmit", data);
    setLoading(true);
    try {
      if (isDelete) {
        await deleteProductFeatures(currentProductFeature.id);
      } else if (isEdit) {
        await updateProductFeatures(currentProductFeature.id, data);
      } else {
        await createProductFeatures(data);
      }
      fetchProductFeaturesData();
      toggleModal();
    } catch (error) {
      console.error(
        `Error ${
          isDelete ? "deleting" : isEdit ? "updating" : "creating"
        } product feature:`,
        error
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mainpage">
      {loading && "Loading..."}
      {!loading && (
        <div className="mainpage-container box-shadow">
          <div className="container-head p-15">
            <h2>Product Features</h2>
            <div className="btns">
              <span className="add-btn" onClick={toggleModal}>
                <IoIosAddCircleOutline />
                <p>Add Product Feature</p>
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
                placeholder="Search ProductFeature Names"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          <div className="houseState-content" style={{ overflowX: "auto" }}>
            <div className="table-container ">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th
                      onClick={handleSortByName}
                      style={{ cursor: "pointer" }}
                    >
                      Product Features{" "}
                      {sortAscending ? (
                        <RiSortAlphabetAsc />
                      ) : (
                        <RiSortAlphabetDesc />
                      )}
                    </th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {getCurrentPageBlocks().length > 0 ? (
                    getCurrentPageBlocks().map((item) => (
                      <tr key={item.id}>
                        <td className="text-left">{item.name}</td>
                        <td className="text-center">
                          <p
                            className={
                              item.activeStatus ? "active" : "inactive"
                            }
                          >
                            {item.activeStatus ? "Active" : "Inactive"}{" "}
                          </p>
                        </td>
                        <td className="text-center">
                          <FaEdit onClick={() => toggleModal(item, true)} />{" "}
                          <FaRegTrashAlt
                            onClick={() => toggleModal(item, false, true)}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center">
                        No Product Features data found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              <Pagination
                currentPage={currentPage}
                pageCount={pageCount}
                setCurrentPage={setCurrentPage}
              />
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <Form1Modal
          title={
            isDelete
              ? "Delete Product Feature"
              : isEdit
              ? "Edit Product Feature"
              : "Add Product Feature"
          }
          name={!isDelete ? "Product Feature Name" : ""}
          defaultValues={currentProductFeature}
          setCurrentItem={setCurrentProductFeature}
          onSubmitHandler={handleFormSubmit}
          onClose={() => toggleModal()}
          isEdit={isEdit}
          isDelete={isDelete}
        />
      )}
    </div>
  );
};

export default ProductFeatures;
