import React, { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";

import { FaSearch, FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { RiSortAlphabetAsc, RiSortAlphabetDesc } from "react-icons/ri";
import { ImCross } from "react-icons/im";
import Pagination from "../../utils/Pagination";
import { createCategoryType, 
  deleteCategoryType, 
  getAllCategory, 
  getAllCategoryTypes, 
  getCategoryTypeById, 
  updateCategoryType } from "../../services/api";
import Loading from "../../components/Loading/Loading";

const CategoryTypes = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [alertM, setAlert] = useState({
    visible: false,
    message: "",
    type: "",
  });

  const [sortAscending, setSortAscending] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const categoriesPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);
  const [categoriesTypeData, setCategoriesTypeData] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [categoryTypeToDelete, setCategoryTypeToDelete] =useState(null);

  const [categoriesData, setCategoriesData] = useState([]);

  const [formData, setFormData] = useState({
    id: 0,
    categoryId: 0,
    referenceNo: 0,
    categoryTypeName: "",   
    activeStatus: true,
  });

  const [errors, setErrors] = useState({
    categoryId: "",
    referenceNo: "",
    categoryTypeName: "",
    activeStatus: "",
  });

const validateForm = () => {
  let formErrors = { categoryId: "", categoryTypeName: "",referenceNo: "", activeStatus: "" };
  let valid = true;

  if (!formData.categoryId || formData.categoryId === "" ) {
    formErrors.categoryId = "Category ID is required";
    valid = false;
  }

  if (!formData.categoryTypeName.trim()) { 
    formErrors.categoryTypeName = "Category type Name is required";
    valid = false;
  }

  if (
    !formData.referenceNo || 
    isNaN(formData.referenceNo) ||
    Number(formData.referenceNo) <= 0
  ) {
    formErrors.referenceNo = "Reference number must be greater than zero";
    valid = false;
  }
    else if (formData.referenceNo.toString().length > 10) {
    formErrors.referenceNo = "Reference number cannot exceed 10 digits";
    valid = false;
  }


  if (formData.activeStatus === null || formData.activeStatus === undefined) {
    formErrors.activeStatus = "Please select a status";
    valid = false;
  }

  setErrors(formErrors);
  return valid;
};

 const fetchCategoriesTypeData = async () => {
  setLoading(true);
  try {
    const response = await getAllCategoryTypes();
    setCategoriesTypeData(response.data);
  } catch (error) {
    console.log("Error fetching Categories data:", error);
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchCategoriesTypeData();
}, []);

const toggleModal = () => {
  setIsModalOpen(!isModalOpen);

  if (isModalOpen) {
    setFormData({
      id: 0,
      categoryId: 0,
      categoryTypeName: "",
      referenceNo: 0,
      activeStatus: true,
    });
    setErrors({
      categoryId: '',
      referenceNo: '',
      categoryTypeName: '',
      activeStatus: '',
    });
  }
};

const toggleEditModal = () => {
  setIsEditModalOpen(!isEditModalOpen);

  if (isEditModalOpen) {
    setFormData({
      id: 0,
      categoryId: 0,
      categoryTypeName: "",
      referenceNo: 0,
      activeStatus: true,
    });
    setErrors({
      categoryId: '',
      referenceNo: '',
      categoryTypeName: '',
      activeStatus: '',
    });
    fetchCategoriesTypeData();
  }
};

  const toggleDeleteModal = () => {
    setIsDeleteModalOpen(!isDeleteModalOpen);
    setCategoryTypeToDelete(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const newValue = name === "activeStatus" ? value === "true" : value;
    
    setFormData({
      ...formData,
      [name]: newValue,
    });
    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };

  const handleSortByName = () => {
    setSortAscending(!sortAscending); 
  };


  const filteredBlocks = categoriesTypeData
  .filter((block) => {
    const category = categoriesData.find(cat => cat.id === block.categoryId);
    return category?.name.toLowerCase().includes(searchTerm.toLowerCase());
  })
  .sort((a, b) => {
    return sortAscending
      ? a.categoryId - b.categoryId
      : b.categoryId - a.categoryId;
  });


  const pageCount = Math.ceil(
      filteredBlocks.length / categoriesPerPage
  );

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * categoriesPerPage;
    const endIndex = startIndex + categoriesPerPage;
    return filteredBlocks.slice(startIndex, endIndex);
  };

  const handleCancel = () => {
  setFormData({
    id: 0,
    categoryId: 0,
    referenceNo: 0,
    activeStatus: true,
  });
  setIsModalOpen(false);
  setIsEditModalOpen(false);
  setIsDeleteModalOpen(false);
  setCategoryTypeToDelete(null);
  setErrors({
    categoryId: "",
    referenceNo: "",
    activeStatus: "",
  });
};


  const handleAddCategoryType = async () => {
    const isValid = validateForm();
    if (!isValid) return;
    setIsModalOpen(false);
    setLoading(true);
    try {
      const response = await createCategoryType(formData);
      console.log(response.data);
      setAlert({
        visible: true,
        message: "Category added successfully!",
        type: "success",
      });
      console.log(alertM.message);
      handleCancel();

      fetchCategoriesTypeData();
    } catch (error) {
      console.log("Error adding Category Type:", error);

      setAlert({
        visible: true,
        message: "Error adding Category Type. Please try again.",
        type: "error",
      });
      console.log(alertM.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEditCategoryType = async (id) => {
    setIsEditModalOpen(false);
    console.log(formData);
    try {
      const response = await getCategoryTypeById(id);
      setFormData(response.data);
      setIsEditModalOpen(true);
    } catch (error) {
      console.log("Error fetching Category data:", error);
    }
  };

  const handleSaveEditCategory = async () => {
    if (!validateForm()) {
      return;
    }
    setIsEditModalOpen(false);
    setLoading(true);
    try {
      const response = await updateCategoryType(formData.id, formData);
      console.log(response.data);
      setAlert({
        visible: true,
        message: "Category updated successfully!",
        type: "success",
      });
      console.log(alertM.message);

      handleCancel();
      fetchCategoriesTypeData();
    } catch (error) {
      console.log("Error updating Category:", error);
      setAlert({
        visible: true,
        message: "Error adding Category. Please try again.",
        type: "error",
      });
      console.log(alertM.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategoryType = async () => {
    if (!categoryTypeToDelete) return;
    setIsDeleteModalOpen(false);
    setLoading(true);
    try {
      await deleteCategoryType(categoryTypeToDelete.id);
      handleCancel();
      setAlert({
        visible: true,
        message: "Category deleted successfully!",
        type: "success",
      });
      console.log(alertM.message);
      fetchCategoriesTypeData();
    } catch (error) {
      console.log("Error deleting Category:", error);
      setAlert({
        visible: true,
        message: "Error deleting Category. Please try again.",
        type: "error",
      });
      console.log(alertM.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteIconClick = (category) => {
    setCategoryTypeToDelete(category);
    setIsDeleteModalOpen(true);
  };


  const fetchCategoriesData = async () => {
  setLoading(true);
  try {
    const response = await getAllCategory();
    setCategoriesData(response.data);
  } catch (error) {
    console.log("Error fetching Categories data:", error);
  } finally {
    setLoading(false);
  }
};

 useEffect(() => {
    fetchCategoriesData();
   }, []);


  return (
    <div className="mainpage">
      {loading && <Loading />}
      {!loading && (
        <div className="mainpage-container box-shadow">
          <div className="container-head p-15">
            <h2>Category Type</h2>
            <div className="btns">
              <span className="add-btn" onClick={toggleModal}>
                <IoIosAddCircleOutline />
                <p>Add Category Type</p>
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
                placeholder="Search Category Names"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>

         <div className="houseState-content" style={{ overflowX: "auto" }}>
            <div className="table-container">
              <table className="custom-table">
                  <thead>
                    <tr>
                      <th 
                      onClick={handleSortByName} 
                      style={{ cursor: "pointer" }}>
                        Category Name
                        {sortAscending ? (
                          <RiSortAlphabetAsc /> 
                        ):(

                          <RiSortAlphabetDesc />
                          )}
                      </th>
                      <th>Category Type Name</th>
                      {/* <th>Reference No</th> */}
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getCurrentPageBlocks().length > 0 ? (
                      getCurrentPageBlocks().map((item) => (
                        <tr key={item.id}>
                          <td >
                            {
                              categoriesData.find(category => category.id === item.categoryId)?.name
                            }
                          </td>
                           <td className="text-left">{item.categoryTypeName}</td>
                          {/* <td className="text-center">{item.referenceNo}</td> */}
                          <td className="text-center">
                            <p className={item.activeStatus ? "active" : "inactive"}>
                              {item.activeStatus ? "Active" : "Inactive"}
                            </p>
                          </td>
                          <td className="text-center">
                            <FaEdit onClick={() => handleEditCategoryType(item.id)} />
                            <FaRegTrashAlt onClick={() => handleDeleteIconClick(item)} />
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center">
                          {loading ? "Loading..." : "No Categories found"}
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

      
      {/* Add Block Modal */}
      {isModalOpen && (
        <div className="screen">
          <div className="screen-container">
            <div className="add-form-head">
              <h3>Add Category Type</h3>
              <span className="close-icon" onClick={toggleModal}>
                <ImCross />
              </span>
            </div>
            <div className="add-forms">

              <div className={`add-form ${errors.categoryId ? "error" : ""}`}>
                  <label htmlFor="categoryId">Category <span className="error">*</span> </label>
                  <select
                    id="categoryId"
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleInputChange}
                    className={errors.categoryId ? "input-error" : ""}
                  >
                    <option value="">Select Category</option>
                    {categoriesData.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                {/* <div className="text-error">
                  {errors.categoryId && errors.categoryId}
                </div> */}
              </div>

              <div className={`add-form ${errors.categoryTypeName ? "error" : ""}`}>
                <label htmlFor="categoryTypeName">Category Type <span className="error">*</span> </label>
                <input
                  type="text"
                  name="categoryTypeName"
                  value={formData.categoryTypeName}
                  onChange={handleInputChange}
                  className={errors.categoryTypeName ? "input-error" : ""}
                  placeholder="Enter category type"
                  maxLength={50}
                />
                 {/* <div className="text-error">
                  {errors.categoryTypeName && errors.categoryTypeName}
                </div> */}
              </div>


              <div className={`add-form ${errors.referenceNo ? "error" : ""}`}>
                <label htmlFor="referenceNo">Reference Number <span className="error">*</span> </label>
                <input
                  type="number"
                  name="referenceNo"
                  value={formData.referenceNo}
                  onChange={handleInputChange}
                  className={errors.referenceNo ? "input-error" : ""}
                  maxLength={10}
                />
                {/* <div className="text-error">
                  {errors.referenceNo && errors.referenceNo}
                </div> */}
              </div>

              <div className="add-form">
                <label htmlFor="activeStatus">Active Status <span className="error">*</span> </label>
                <div className="custom-radio-group">
                  <label className="custom-radio-label">
                    <input
                      type="radio"
                      name="activeStatus"
                      value={true}
                      checked={formData.activeStatus === true}
                      onChange={handleInputChange}
                    />
                    Active
                  </label>
                  <label className="custom-radio-label">
                    <input
                      type="radio"
                      name="activeStatus"
                      value={false}
                      checked={formData.activeStatus === false}
                      onChange={handleInputChange}
                    />
                    Inactive
                  </label>
                </div>
                {/* {errors.activeStatus && (
                  <span className="error-message">{errors.activeStatus}</span>
                )} */}
              </div>

              <div className="btn-container">
                <div className="addforbtns">
                  <div className="btn-cancel" onClick={toggleModal}>Cancel</div>
                  <button className="btn" onClick={handleAddCategoryType}>
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* Edit Block Modal */}

      {isEditModalOpen && (
        <div className="screen">
          <div className="screen-container">
            <div className="add-form-head">
              <h3>Edit Category Type</h3>
              <span className="close-icon" onClick={toggleEditModal}>
                <ImCross />
              </span>
            </div>
            <div className="add-forms">

              <input type="hidden" name="id" value={formData.id} />

              <div className={`add-form ${errors.categoryId ? "error" : ""}`}>
                <label htmlFor="categoryId">Category <span className="error">*</span> </label>
                <select
                  id="categoryId"
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleInputChange}
                  className={errors.categoryId ? "input-error" : ""}
                >
                  <option value="">Select Category</option>
                  {categoriesData.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
               {/* <div className="text-error">
                  {errors.categoryId && errors.categoryId}
                </div> */}

              </div>

              <div className={`add-form ${errors.categoryTypeName ? "error" : ""}`}>
                <label htmlFor="categoryTypeName">Category Type <span className="error">*</span> </label>
                <input
                  type="text"
                  name="categoryTypeName"
                  value={formData.categoryTypeName}
                  onChange={handleInputChange}
                  className={errors.categoryTypeName ? "input-error" : ""}
                  placeholder="Enter category type"
                  maxLength={50}
                />
                {/* <div className="text-error">
                  {errors.categoryTypeName && errors.categoryTypeName}
                </div> */}
              </div>


              <div className={`add-form ${errors.referenceNo ? "error" : ""}`}>
                <label htmlFor="referenceNo">Reference Number <span className="error">*</span> </label>
                <input
                  type="number"
                  name="referenceNo"
                  value={formData.referenceNo}
                  onChange={handleInputChange}
                  className={errors.referenceNo ? "input-error" : ""}
                  maxLength={10}
                />
                 {/* <div className="text-error">
                  {errors.referenceNo && errors.referenceNo}
                </div> */}
              </div>

              <div className="add-form">
                <label htmlFor="activeStatus">Active Status <span className="error">*</span> </label>
                <div className="custom-radio-group">
                  <label className="custom-radio-label">
                    <input
                      type="radio"
                      name="activeStatus"
                      value={true}
                      checked={formData.activeStatus === true}
                      onChange={handleInputChange}
                    />
                    Active
                  </label>
                  <label className="custom-radio-label">
                    <input
                      type="radio"
                      name="activeStatus"
                      value={false}
                      checked={formData.activeStatus === false}
                      onChange={handleInputChange}
                    />
                    Inactive
                  </label>
                </div>
                {/* {errors.activeStatus && (
                  <span className="error-message">{errors.activeStatus}</span>
                )} */}
              </div>

              <div className="btn-container">
                <div className="addforbtns">
                  <div className="btn-cancel" onClick={toggleEditModal}>Cancel</div>
                  <button className="btn" onClick={handleSaveEditCategory}>
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Block Modal */}
      {isDeleteModalOpen && (
        <div className="screen">
          <div className="screen-container delete-popup">
            <div className="add-form-head">
              <h3>Confirm Deletion</h3>
              <span className="close-icon" onClick={toggleDeleteModal}>
                <ImCross />
              </span>
            </div>
            <div className="close-form">
              <h2>Are you sure you want to delete?</h2>
              <p>This action is permanent and cannot be undone.</p>
              <div className="btn-container">
                <div className="addforbtns">
                  <button className="delete btn" onClick={handleDeleteCategoryType}>
                    Yes, Delete
                  </button>
                  <button className="btn-cancel" onClick={toggleDeleteModal}>
                    No, Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
      </div>

      )}
    </div>
  );
};

export default CategoryTypes;
