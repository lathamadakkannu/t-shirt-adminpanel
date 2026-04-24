import React, { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import {
  getAllTemplates,
  createTemplate,
  fetchTemplateById,
  updateTemplate,
  deleteTemplate,
  getAllTemplateCategories
} from "../../services/api";
import { FaSearch, FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { RiSortAlphabetAsc, RiSortAlphabetDesc } from "react-icons/ri";
import { ImCross } from "react-icons/im";
import Pagination from "../../utils/Pagination";
import { MdDeleteForever } from 'react-icons/md';
import Loading from "../../components/Loading/Loading";

const Templates = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [alertM, setAlert] = useState({
    visible: false,
    message: "",
    type: "",
  });

  const [sortAscending, setSortAscending] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const templatesPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);

  const [templatesData, setTemplatesData] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [templateToDelete, setTemplateToDelete] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    id: 0,
    templateCategoryId: 0,
    name: "",
    templateNo:"",
    imageUrl: "",
    activeStatus: true,
    image: null,
  });
  
  const [errors, setErrors] = useState({
    templateCategoryId: "",
    templateNo: 0,
    imageUrl: "",
    activeStatus: true,
  });

  const fetchTemplatesData = async () => {
    setLoading(true);
    try {
      const response = await getAllTemplates();
      setTemplatesData(response.data);
    } catch (error) {
      console.error("Error fetching Templates data:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchTemplatesData();
  }, []);


  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);

    if (isModalOpen) {
      setFormData({
        id: 0,
        templateCategoryId: 0,
        name: "",
        templateNo: 0,
        imageUrl: "",
        activeStatus: true,
      });
      setErrors({
        templateCategoryId:'',
        templateNo: 0,
        imageUrl: "",
        activeStatus: true,
      });
    }
  };

  const toggleEditModal = () => {
    setIsEditModalOpen(!isEditModalOpen);
    if (isEditModalOpen) {
      setFormData({
        id: 0,
        templateCategoryId: 0,
        name: "",
        templateNo: 0,
        imageUrl: "",
        activeStatus: true,
      });
      setErrors({
        templateCategoryId: '',
        templateNo: 0,
        imageUrl: "",
        activeStatus: true,
      });
      fetchTemplatesData();
    }
  };

  const toggleDeleteModal = () => {
    setIsDeleteModalOpen(!isDeleteModalOpen);
    setTemplateToDelete(null);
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

  const validateForm = () => {
    let formErrors = {
      templateCategoryId: "",
      templateNo: 0,
      imageUrl: "",
      activeStatus: true,
    };

    let valid = true;

    if (!formData.templateCategoryId || formData.templateCategoryId === "" || formData.templateCategoryId === "0") {
      formErrors.templateCategoryId = "Please select a category";
      valid = false;
    }

    if (
    formData.templateNo === "" ||
    formData.templateNo === null ||
    isNaN(Number(formData.templateNo)) ||
     Number(formData.templateNo) <= 0
  ) {
    formErrors.templateNo = "Template number must be positive number";
    valid = false;
  }
    else if (formData.templateNo.toString().length > 10) {
    formErrors.templateNo = "Template number cannot exceed 10 digits";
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

  const handleSortByName = () => {
    setSortAscending(!sortAscending); 
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  }; 

  const handleCancel = () => {
    setFormData({
      id: 0,
      templateCategoryId: 0,
      name: "",
      templateNo: 0,
      imageUrl: "",
      activeStatus: true,
    });
    setIsModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setTemplateToDelete(null);
    setErrors({
      templateCategoryId: 0,
      templateNo: 0,
      imageUrl: "",
      activeStatus: true,
    });
  };


  const handleAddTemplate = async (e) => {
    e.preventDefault(); 
    const isValid = validateForm();
    if (!isValid) return;

    setIsModalOpen(false);
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("TemplateCategoryId", formData.templateCategoryId); 
      formDataToSend.append("Name", formData.name);                             
      formDataToSend.append("TemplateNo", formData.templateNo);               
      formDataToSend.append("ActiveStatus", formData.activeStatus);           
      
      if (formData.image) {
        formDataToSend.append("ImageFile", formData.image);                   
      }

      const response = await createTemplate(formDataToSend);
      console.log("API Response:", response.data);

      setAlert({
        visible: true,
        message: "Template data added successfully!",
        type: "success",
      });

      handleCancel();
      fetchTemplatesData();

    } catch (error) {
      console.error("API Response Error:", error);
      setAlert({
        visible: true,
        message: "Error adding Template Data. Please try again.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleEditTemplate = async (id) => {
    setIsEditModalOpen(false);
    console.log(formData);
    try {
      const response = await fetchTemplateById(id);
      setFormData(response.data);
      setIsEditModalOpen(true);
    } catch (error) {
      console.error("Error fetching Template details:", error);
    }
  };

  console.log(formData);


const handleSaveEditTemplate = async (e) => {
  e.preventDefault();
  const isValid = validateForm();
  if (!isValid) return;

  setIsEditModalOpen(false);
  setLoading(true);

  try {
    const formDataToSend = new FormData();
    formDataToSend.append("Id", formData.id); 
    formDataToSend.append("TemplateCategoryId", formData.templateCategoryId);
    formDataToSend.append("Name", formData.name);
    formDataToSend.append("TemplateNo", formData.templateNo);
    formDataToSend.append("ActiveStatus", formData.activeStatus);

    if (formData.image) {
      formDataToSend.append("ImageFile", formData.image);
    }

    const response = await updateTemplate(formData.id, formDataToSend);
    console.log("API Response:", response.data);

    console.log("Updated success");

    setAlert({
      visible: true,
      message: "Template data updated successfully!",
      type: "success",
    });

    handleCancel();
    fetchTemplatesData();
  } catch (error) {
    console.error("Error updating Template data:", error.response?.data || error.message);
    setAlert({
      visible: true,
      message: "Error updating Template data. Please try again.",
      type: "error",
    });
  } finally {
    setLoading(false);
  }
};


  const handleDeleteTemplate = async () => {
    if (!templateToDelete) return;
    setIsDeleteModalOpen(false);
    setLoading(true);
    try {
      await deleteTemplate(templateToDelete.id);
      handleCancel();
      setAlert({
        visible: true,
        message: "Template deleted successfully!",
        type: "success",
      });
      console.log(alertM.message);
      fetchTemplatesData();
    } catch (error) {
      console.error("Error deleting Template:", error);
      setAlert({
        visible: true,
        message: "Error deleting Template. Please try again.",
        type: "error",
      });
      console.log(alertM.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteIconClick = (template) => {
    setTemplateToDelete(template);
    setIsDeleteModalOpen(true);
  };

  const [templateCategories, setTemplateCategories] = useState([]);

  const fetchTemplateCategories = async () => {
    setLoading(true);
    try {
      const response = await getAllTemplateCategories();
      setTemplateCategories(response.data);
    } catch (error) {
      console.error("Error fetching template categories:", error);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchTemplateCategories();
  }, []);

   const filteredTemplates = templatesData
  .filter((template) => {
    const categoryName = templateCategories.find(
      (category) => category.id === template.templateCategoryId
    )?.name?.toLowerCase() || "";

    return categoryName.includes(searchTerm.toLowerCase());
  })
  .sort((a, b) => {
    const nameA = templateCategories.find(
      (category) => category.id === a.templateCategoryId
    )?.name?.toLowerCase() || "";
    const nameB = templateCategories.find(
      (category) => category.id === b.templateCategoryId
    )?.name?.toLowerCase() || "";

    return sortAscending
      ? nameA.localeCompare(nameB)
      : nameB.localeCompare(nameA);
  });


  const pageCount = Math.ceil(filteredTemplates.length / templatesPerPage);

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * templatesPerPage;
    const endIndex = startIndex + templatesPerPage;
    return filteredTemplates.slice(startIndex, endIndex);
  };

  
  return (
    <div className="mainpage">
      {loading && <Loading />}
      {!loading && (
        <div className="mainpage-container box-shadow">
          <div className="container-head p-15">
            <h2>Templates Data</h2>
            <div className="btns">
              <span className="add-btn" onClick={toggleModal}>
                <IoIosAddCircleOutline />
                <p>Add Template</p>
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
                placeholder="Search Templates"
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
                      Template Category Name{" "}
                      {sortAscending ? (
                        <RiSortAlphabetAsc />
                      ) : (
                        <RiSortAlphabetDesc />
                      )}
                    </th>

                    <th>Image</th>
                   
                    {/* <th>TemplateNo</th> */}
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {getCurrentPageBlocks().length > 0 ? (
                    getCurrentPageBlocks().map((item) => (
                      <tr key={item.id}>
                        {/* <td className="text-left">{item.name}</td> */}
                        <td>
                          {
                            templateCategories.find(category => category.id === item.templateCategoryId)?.name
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

                        {/* <td className="text-center">{item.templateNo}</td> */}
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
                          <FaEdit onClick={() => handleEditTemplate(item.id)} />{" "}
                          <FaRegTrashAlt
                            onClick={() => handleDeleteIconClick(item)}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center">
                        No Templates found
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

      {/* Add Template Modal */}
      {isModalOpen && (
        <div className="content-management">
          <div className="slide">
            <div className="slide-container">
              <div className="slide-content">
                <div className="slide-content-head">
                <h3>Add Template Details</h3>
                <span className="close-icon" onClick={toggleModal}>
                  <ImCross />
                </span>
                </div>
                <div className="slide-content-details">
                  <form className="form" onSubmit={handleAddTemplate}>
                    <div className="form-inputs">
                
                      <div className={`input-box  ${errors.templateCategoryId ? "error" : ""}`}>
                        <label htmlFor="templateCategoryId">Template Category<span className="error">*</span> </label>
                          <select
                            id="templateCategoryId"
                            name="templateCategoryId"
                            value={formData.templateCategoryId}
                            onChange={handleInputChange}
                            className={errors.templateCategoryId ? "input-error" : ""}
                          >
                            <option value="">Select Category</option>
                            {templateCategories.map((category) => (
                              <option key={category.id} value={category.id}>
                                {category.name}
                              </option>
                            ))}
                          </select>
                          {/* <div className="text-error">
                            {errors.templateCategoryId ? `${errors.templateCategoryId}` : ""}
                          </div> */}
                      </div>

                      <div className={`input-box  ${errors.templateNo ? "error" : ""}`}>
                        <label htmlFor="templateNo">Template Number <span className="error">*</span> </label>
                        <input
                          type="number"
                          name="templateNo"
                          maxLength={10}
                          value={formData.templateNo}
                          onChange={handleInputChange}
                          className={errors.templateNo ? "input-error" : ""}
                        />
                         {/* <div className="text-error">
                          {errors.templateNo ? `${errors.templateNo}` : ""}
                        </div> */}
                      </div>

                      <div className={`input-box  ${errors.imageUrl ? "error" : ""}`}>
                         <div className="form4">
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

                      <div className="custom-radio-options">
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
                        </div>
                      </div>
                    </div>

                    <div className="form-btns-container">
                      <div className="alert-msg">
                        <span className="error">*</span> is mandatory.
                      </div>
                     
                       <div className="btn-container">
                       <div className="form-btns">
                          <div className="btn-cancel" onClick={toggleModal}>
                            Cancel
                          </div>
                          <button className="btn" onClick={handleAddTemplate}>
                            save
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Block Modal */}
      {isEditModalOpen && (
      <div className="content-management">
        <div className="slide">
          <div className="slide-container">
            <div className="slide-content">

              <div className="slide-content-head">
                <h3>Edit Template Details</h3>
                <span className="close-icon" onClick={toggleEditModal}>
                  <ImCross />
                </span>
              </div>

              <div className="slide-content-details">
                <form className="form" onSubmit={handleSaveEditTemplate}>
                  <div className="form-inputs">
                 
                    <div className={`input-box  ${errors.templateCategoryId ? "error" : ""}`}>
                      <label htmlFor="templateCategoryId">Template Category<span className="error">*</span> </label>
                      <select
                        id="templateCategoryId"
                        name="templateCategoryId"
                        value={formData.templateCategoryId}
                        onChange={handleInputChange}
                        className={errors.templateCategoryId ? "input-error" : ""}
                      >
                        <option value="">Select Category</option>
                        {templateCategories.map((category) => (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                      {/* <div className="text-error">
                         {errors.templateCategoryId && errors.templateCategoryId}
                      </div> */}
                    </div>

                    <div className={`input-box  ${errors.templateNo ? "error" : ""}`}>
                      <label htmlFor="templateNo">Template Number <span className="error">*</span> </label>
                      <input
                        type="number"
                        id="templateNo"
                        name="templateNo"
                        maxLength={10}
                        value={formData.templateNo}
                        onChange={handleInputChange}
                        className={errors.templateNo ? "input-error" : ""}
                      />
                    </div>

                    <div className={`input-box ${errors.imageUrl ? "error" : ""}`}>
                      <div className="form4">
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

                   
                    <div className="custom-radio-options">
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

                        </div>
                      </div>
                    </div>
                  

                    <div className="form-btns-container">
                      <div className="alert-msg">
                        <span className="error">*</span> is mandatory.
                      </div>
                     
                       <div className="btn-container">
                       <div className="form-btns">
                          <div className="btn-cancel" onClick={toggleEditModal}>
                            Cancel
                          </div>
                          <button
                            className="btn"
                            onClick={handleSaveEditTemplate}
                            // disabled={isLoading}
                          >
                            save
                          </button>
                        </div>
                      </div>
                    </div>
                </form>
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
                  <button className="delete btn" onClick={handleDeleteTemplate}>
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

export default Templates;
