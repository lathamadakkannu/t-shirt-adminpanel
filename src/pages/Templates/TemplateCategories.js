import React, { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import {
  getAllTemplateCategories,
  createTemplateCategory,
  fetchTemplateCategoryById,
  updateTemplateCategory,
  deleteTemplateCategory,
  getAllTemplateGroups
} from "../../services/api";
import { FaSearch, FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { RiSortAlphabetAsc, RiSortAlphabetDesc } from "react-icons/ri";
import { ImCross } from "react-icons/im";
import Pagination from "../../utils/Pagination";
import { MdDeleteForever } from 'react-icons/md';
import Loading from "../../components/Loading/Loading";


const TemplateCategories = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [alertM, setAlert] = useState({
    visible: false,
    message: "",
    type: "",
  });

  const [sortAscending, setSortAscending] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const templateCategoriesPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);
  const [templateCategoriesData, setTemplateCategoriesData] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [templateCategoryToDelete, setTemplateCategoryToDelete] =useState(null);

  const [formData, setFormData] = useState({
    id: 0,
    templateGroupId: 0,
    name: "",
    imageUrl: "",
    image: null,
    activeStatus: true,
  });
  const [errors, setErrors] = useState({
    id: 0,
    templateGroupId: 0,
    name: "",
    imageUrl: "",
    activeStatus: "",
  });

  const validateForm = () => {
    let formErrors = { name: "",imageUrl: "", templateGroupId: 0, activeStatus: "" };
    let valid = true;

    if (formData.name.trim() === "") {
      formErrors.name = "Template Category name required";
      valid = false;
    }

    if (!formData.templateGroupId || formData.templateGroupId === "0") {
    formErrors.templateGroupId = "Please select a template group";
    valid = false;
    } 

    if (!formData.imageUrl || typeof formData.imageUrl !== "string" || formData.imageUrl.trim() === "") {
      formErrors.imageUrl = "Image URL is required";
      valid = false;
    }

    if (formData.activeStatus === null || formData.activeStatus === undefined) {
      formErrors.activeStatus = "Please select a status";
      valid = false;
    }

    setErrors(formErrors);
    return valid;
  };

  const fetchTemplateCategoriesData = async () => {
    setLoading(true);
    try {
      const response = await getAllTemplateCategories();
      setTemplateCategoriesData(response.data);
    } catch (error) {
      console.error("Error fetching Template Categories data:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchTemplateCategoriesData();
  }, []);

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);

    if (isModalOpen) {
      setFormData({
        id: 0,
        templateGroupId: 0,
        name: "",
        imageUrl: "",
        activeStatus: true,
      });
      setErrors({
        name: "",
        templateGroupId: 0,
        imageUrl: "",
        activeStatus: "",
      });
    }
  };

  const toggleEditModal = () => {
    setIsEditModalOpen(!isEditModalOpen);
    if (isEditModalOpen) {
      setFormData({
        id: 0,
        templateGroupId: 0,
        name: "",
        imageUrl: "",
        activeStatus: true,
      });
      setErrors({
        name: "",
        templateGroupId: 0,
        imageUrl: "",
        activeStatus: "",
      });
      fetchTemplateCategoriesData();
    }
  };

  const toggleDeleteModal = () => {
    setIsDeleteModalOpen(!isDeleteModalOpen);
    setTemplateCategoryToDelete(null);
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


  const handleFileChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  setFormData((prevState) => ({
    ...prevState,
    image: file,
    imageUrl: URL.createObjectURL(file),
  }));
  setErrors((prevState) => ({
    ...prevState,
    imageUrl: "",
  }));
  
};


  const handleRemoveImage = () => {
    setFormData((prevState) => ({
      ...prevState,
      image: null,
      imageUrl: "",
    }));
  };


  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };
  const handleSortByName = () => {
    setSortAscending(!sortAscending); 
  };


  const handleCancel = () => {
    setFormData({
      id: 0,
      templateGroupId: 0,
      name: "",
      imageUrl: "",
      activeStatus: true,
    });
    setIsModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setTemplateCategoryToDelete(null);
    setErrors({
      name: "",
      templateGroupId: 0,
      imageUrl: "",
      activeStatus: "",
    });
  };

  const handleAddTemplateCategory = async (e) => {
  e.preventDefault(); 
  const isValid = validateForm();
  if (!isValid) return;

  setIsModalOpen(false);
  setLoading(true);

  try {
    const formDataToSend = new FormData();
    formDataToSend.append("Id", formData.id);
    formDataToSend.append("TemplateGroupId", formData.templateGroupId);
    formDataToSend.append("Name", formData.name);
    formDataToSend.append("ImageUrl", formData.imageUrl); 
    formDataToSend.append("ActiveStatus", formData.activeStatus);

    if (formData.image) {
      formDataToSend.append("ImageFile", formData.image); 
    }

    const response = await createTemplateCategory(formDataToSend);
    console.log("API Response:", response.data);

    setAlert({
      visible: true,
      message: "Template Category added successfully!",
      type: "success",
    });

    handleCancel();
    fetchTemplateCategoriesData();

  } catch (error) {
    console.error("API Response Error:", error);
    setAlert({
      visible: true,
      message: "Error adding Template Category. Please try again.",
      type: "error",
    });
  } finally {
    setLoading(false);
  }
};


  const handleEditTemplateCategory = async (id) => {
    setIsEditModalOpen(false);
    console.log(formData);
    try {
      const response = await fetchTemplateCategoryById(id);
      setFormData(response.data);
      setIsEditModalOpen(true);
    } catch (error) {
      console.error("Error fetching TemplateCategory data:", error);
    }
  };
 
  const handleSaveEditTemplateCategory = async (e) => {
  e.preventDefault();
  const isValid = validateForm();
  if (!isValid) return;

  setIsEditModalOpen(false);
  setLoading(true);

  try {
    const formDataToSend = new FormData();
    formDataToSend.append("Id", formData.id);
    formDataToSend.append("TemplateGroupId", formData.templateGroupId);
    formDataToSend.append("Name", formData.name);
    formDataToSend.append("ActiveStatus", formData.activeStatus);

    if (formData.image) {
      formDataToSend.append("ImageFile", formData.image);
    }

    const response = await updateTemplateCategory(formData.id, formDataToSend);
    console.log("API Response:", response.data);

    setAlert({
      visible: true,
      message: "TemplateCategory updated successfully!",
      type: "success",
    });

    handleCancel();
    fetchTemplateCategoriesData();
  } catch (error) {
    console.error("Error updating TemplateCategory:", error.response?.data || error.message);
    setAlert({
      visible: true,
      message: "Error updating TemplateCategory. Please try again.",
      type: "error",
    });
  } finally {
    setLoading(false);
  }
};


  const handleDeleteTemplateCategory = async () => {
    if (!templateCategoryToDelete) return;
    setIsDeleteModalOpen(false);
    setLoading(true);
    try {
      await deleteTemplateCategory(templateCategoryToDelete.id);
      handleCancel();
      setAlert({
        visible: true,
        message: "Template Category deleted successfully!",
        type: "success",
      });
      console.log(alertM.message);
      fetchTemplateCategoriesData();
    } catch (error) {
      console.error("Error deleting Template Category:", error);
      setAlert({
        visible: true,
        message: "Error deleting Template Category. Please try again.",
        type: "error",
      });
      console.log(alertM.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteIconClick = (templateCategory) => {
    setTemplateCategoryToDelete(templateCategory);
    setIsDeleteModalOpen(true);
  };


  const [templateGroups, setTemplateGroups] = useState([]);

  const fetchTemplateGroups = async () => {
    setLoading(true);
    try {
      const response = await getAllTemplateGroups();
      setTemplateGroups(response.data);
    } catch (error) {
      console.error("Error fetching template groups:", error);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchTemplateGroups();
  }, []);
  
   const filteredBlocks = templateCategoriesData
  .filter((block) => {
    const blockName = block.name?.toLowerCase() || "";
    const groupName = templateGroups.find(
      (group) => group.id === block.templateGroupId
    )?.name?.toLowerCase() || "";

    return (
      blockName.includes(searchTerm.toLowerCase()) ||
      groupName.includes(searchTerm.toLowerCase())
    );
  })
  .sort((a, b) => {
    const nameA = templateGroups.find(
      (group) => group.id === a.templateGroupId
    )?.name?.toLowerCase() || "";
    const nameB = templateGroups.find(
      (group) => group.id === b.templateGroupId
    )?.name?.toLowerCase() || "";

    return sortAscending
      ? nameA.localeCompare(nameB)
      : nameB.localeCompare(nameA);
  });


  const pageCount = Math.ceil(
    filteredBlocks.length / templateCategoriesPerPage
  );

    const getCurrentPageBlocks = () => {
    const startIndex = currentPage * templateCategoriesPerPage;
    const endIndex = startIndex + templateCategoriesPerPage;
    return filteredBlocks.slice(startIndex, endIndex);
  };
  
  return (
    <div className="mainpage">
      {loading && <Loading />}
      {!loading && (
        <div className="mainpage-container box-shadow">
          <div className="container-head p-15">
            <h2>Template Categories</h2>
            <div className="btns">
              <span className="add-btn" onClick={toggleModal}>
                <IoIosAddCircleOutline />
                <p>Add Template Category</p>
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
                placeholder="Search Template Category Names"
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
                      Template Category Name
                      {sortAscending ? (
                        <RiSortAlphabetAsc />
                      ) : (
                        <RiSortAlphabetDesc />
                      )}
                    </th>
                    <th>Template Group </th>
                    <th>Image</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {getCurrentPageBlocks().length > 0 ? (
                    getCurrentPageBlocks().map((item) => (
                      <tr key={item.id}>
                       
                       <td className="text-left">{item.name}</td>
                       <td >
                          {
                            templateGroups.find(group => group.id === item.templateGroupId)?.name
                          }
                        </td>

                        <td className="text-center">
                          {item.imageUrl ? (
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              style={{ width: "50px", height: "auto", objectFit: "cover" }}
                            />
                          ) : (
                            "No Image"
                          )}
                        </td>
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
                          <FaEdit
                            onClick={() => handleEditTemplateCategory(item.id)}
                          />{" "}
                          <FaRegTrashAlt
                            onClick={() => handleDeleteIconClick(item)}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">
                        No Template Categories found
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
              <h3>Add Template Category</h3>
              <span className="close-icon" onClick={toggleModal}>
                <ImCross />
              </span>
            </div>
            <div className="add-forms">
              <div className={`add-form ${errors.name ? "error" : ""}`}>
                <label htmlFor="name">Template Category Name <span className="error">*</span> </label>
                <input
                  type="text"
                  name="name"
                  maxLength={50}
                  value={formData.name}
                  onChange={handleInputChange}
                  className={errors.name ? "input-error" : ""}
                />
                 {/* <div className="text-error">
                  {errors.name ? `${errors.name}` : ""}
                </div> */}

                <label htmlFor="templateGroupId">Template Group <span className="error">*</span> </label>
                <select
                  id="templateGroupId"
                  name="templateGroupId"
                  value={formData.templateGroupId}
                  onChange={handleInputChange}
                  className={errors.templateGroupId ? "input-error" : ""}
                >
                <option value="">Select Template Group</option>
                {templateGroups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.name}
                  </option>
                ))}
              </select>

               {/* <div className="text-error">
                {errors.templateGroupId ? `${errors.templateGroupId}` : ""}
              </div> */}

               <div className={`form4  ${errors.imageUrl ? "error" : ""}`}>
                    <label>
                     {formData.imageUrl ? "Image Uploaded" : "Add Image"}<span className="error">*</span>
                    </label>
                    {!formData.imageUrl && (
                      <div className="image-upload">
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png"
                          className="content-input-img"
                          onChange={handleFileChange}
                        />
                      </div>
                     )}

                    {formData.imageUrl && (
                      <div className="image-preview">
                        <img
                          src={formData.imageUrl}
                          alt="Preview"
                          style={{ width: "100px", height: "100px", marginTop: "10px" }}
                        />
                        <MdDeleteForever
                          className="delete-icon"
                          style={{ cursor: "pointer", color: "red", marginLeft: "10px" }}
                          onClick={handleRemoveImage}
                        />
                      </div>
                    )}
              </div>
                           
                {/* <div className="text-error">
                  {errors.imageUrl ? `${errors.imageUrl}` : ""}
                </div> */}
              </div>

              <div className="btn-container">
                <div className="addforbtns">
                  <div className="btn-cancel" onClick={toggleModal}>
                    Cancel
                  </div>
                  <button className="btn" onClick={handleAddTemplateCategory}>
                    save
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
              <h3>Edit Template Category</h3>
              <span className="close-icon" onClick={toggleEditModal}>
                <ImCross />
              </span>
            </div>
            <div className="add-forms">
              <div className="add-form">
                <label htmlFor="name">Template Category Name <span className="error">*</span> </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  maxLength={50}
                  value={formData.name}
                  onChange={handleInputChange}
                  className={errors.name ? "input-error" : ""}
                />
              </div>
              <div className="add-form">
                <label htmlFor="templateGroupId">Template Group<span className="error">*</span> </label>
                <select
                  id="templateGroupId"
                  name="templateGroupId"
                  value={formData.templateGroupId}
                  onChange={handleInputChange}
                  className={errors.templateGroupId ? "input-error" : ""}
                >
                  <option value="">Select Template Group</option>
                  {templateGroups.map((group) => (
                    <option key={group.id} value={group.id}>
                      {group.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="add-form">
                <div className={`form4  ${errors.imageUrl ? "error" : ""}`}>
                  <label>
                   {formData.imageUrl ? "Image Uploaded" : "Add Image"}<span className="error">*</span>
                  </label>
                  {!formData.imageUrl && (
                      <div className="image-upload">
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png"
                          className="content-input-img"
                          onChange={handleFileChange}
                        />
                      </div>
                   )}
                  {formData.imageUrl && (
                    <div className="image-preview">
                      <img
                        src={formData.imageUrl}
                        alt="Preview"
                        style={{ width: "100px", height: "100px", marginTop: "10px" }}
                      />
                      <MdDeleteForever
                        className="delete-icon"
                        style={{ cursor: "pointer", color: "red", marginLeft: "10px" }}
                        onClick={handleRemoveImage}
                      />
                    </div>
                  )}
                 {/* <div className="text-error">
                    {errors.imageUrl ? `${errors.imageUrl}` : ""}
                  </div> */}
                </div>
              </div>
              <div className="add-form">
                <label htmlFor="activeStatus">Active Status: <span className="error">*</span> </label>
                <div className="custom-radio-group">
                  <label className="custom-radio-label">
                    <input
                      type="radio"
                      name="activeStatus"
                      value={true}
                      checked={formData.activeStatus === true}
                      onChange={handleInputChange}
                      className="custom-radio-input"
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
                      className="custom-radio-input"
                    />
                    Inactive
                  </label>
                  {/* {errors.activeStatus && (
                    <span className="error-message">{errors.activeStatus}</span>
                  )} */}
                </div>
              </div>

              <div className="btn-container">
                <div className="addforbtns">
                  <div className="btn-cancel" onClick={toggleEditModal}>
                    Cancel
                  </div>
                  <button
                    className="btn"
                    onClick={handleSaveEditTemplateCategory}
                    // disabled={isLoading}
                  >
                    save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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
                  <button className="delete btn" onClick={handleDeleteTemplateCategory}>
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

export default TemplateCategories;
