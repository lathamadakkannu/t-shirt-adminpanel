import React, { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import {
  getAllTemplateImages,
  createTemplateImage,
  fetchTemplateImageById,
  updateTemplateImage,
  deleteTemplateImage,
  deleteWebImage,
  uploadWebImage,
} from "../../services/api";
import { FaRegTrashAlt, FaEdit } from "react-icons/fa";

import { ImCross } from "react-icons/im";
import Pagination from "../../utils/Pagination";
import { MdDeleteForever } from 'react-icons/md';

const TemplateImages = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [alertM, setAlert] = useState({
    visible: false,
    message: "",
    type: "",
  });

  const templateImagesPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);
  const [templateImagesData, setTemplateImagesData] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [templateImageToDelete, setTemplateImageToDelete] = useState(null);

  const [formData, setFormData] = useState({
    id: 0,
    templateId: 0,
    imageUrl: null,
    activeStatus: true,
  });

   const [imageData, setImageData] = useState({
      image: null,
      imageUrl: null,
      fileName: null,
    });

  const [errors, setErrors] = useState({
    id: 0,
    templateId: 0,
    imageUrl: "",
    activeStatus: true,
  });

  const validateForm = () => {
    let formErrors = { imageUrl: "", templateId: 0, activeStatus: "" };
    let valid = true;


    if (!formData.imageUrl || typeof formData.imageUrl !== "string" || formData.imageUrl.trim() === "") {
      formErrors.imageUrl = "Image URL is required";
      valid = false;
    }

    if (
      formData.templateId === null ||
      formData.templateId === undefined ||
      isNaN(Number(formData.templateId)) ||
      Number(formData.templateId) <= 0
    ) {
      formErrors.templateId = "Template ID must be a number greater than 0";
      valid = false;
    }

    if (formData.activeStatus === null || formData.activeStatus === undefined) {
      formErrors.activeStatus = "Please select a status";
      valid = false;
    }

    setErrors(formErrors);
    return valid;
  };

     const handleFileChange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
  
      const form = new FormData();
      form.append("file", file);
  
      try {
        const response = await uploadWebImage(form);
        const { imageUrl, fileName } = response.data;
  
        setImageData({
          image: file,
          imageUrl,
          fileName,
        });
  
        setFormData(prev => ({
          ...prev,
          imageUrl,
        }));
  
        setErrors(prev => ({
          ...prev,
          imageUrl: "",
        }));
  
      } catch (error) {
        console.error("Upload failed:", error);
      }
    };
  
    const handleRemoveImage = async () => {
      if (!imageData.imageUrl) {
        setImageData({ image: null, imageUrl: null, fileName: null });
        setFormData(prev => ({ ...prev, imageUrl: null }));
        return;
      }
  
      try {
        await deleteWebImage(imageData.imageUrl); 
        setImageData({ image: null, imageUrl: null, fileName: null });
        setFormData(prev => ({ ...prev, imageUrl: null }));
      } catch (error) {
        console.error("Delete failed:", error);
      }
    };

  const fetchTemplateImagesData = async () => {
    setLoading(true);
    try {
      const response = await getAllTemplateImages();
      setTemplateImagesData(response.data);
    } catch (error) {
      console.error("Error fetching TemplateImages data:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchTemplateImagesData();
  }, []);

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);

    if (isModalOpen) {
      setFormData({
        id: 0,
        templateId: 0,
        imageUrl: "",
        activeStatus: true,
      });
      setErrors({
        templateId: 0,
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
        templateId: 0,
        imageUrl: "",
        activeStatus: true,
      });
        setImageData({
        image: null,
        imageUrl: "" || null,
        fileName: null,
      });
      setErrors({
        templateId: 0,
        imageUrl: "",
        activeStatus: true,
      });
      fetchTemplateImagesData();
    }
  };

  const toggleDeleteModal = () => {
    setIsDeleteModalOpen(!isDeleteModalOpen);
    setTemplateImageToDelete(null);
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

  const pageCount = Math.ceil(
    templateImagesData.length / templateImagesPerPage
  );

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * templateImagesPerPage;
    const endIndex = startIndex + templateImagesPerPage;
    return templateImagesData.slice(startIndex, endIndex);
  };

  const handleCancel = () => {
    setFormData({
      id: 0,
      templateId: 0,
      imageUrl: "",
      activeStatus: true,
    });
    setImageData({
      image: null,
      imageUrl: null,
      fileName: null,
    });
    setIsModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setTemplateImageToDelete(null);
    setErrors({
      templateId: 0,
      imageUrl: "",
      activeStatus: true,
    });
  };

  const handleAddTemplateImage = async () => {
    const isValid = validateForm();
    if (!isValid) return;
    setIsModalOpen(false);
    setLoading(true);
    try {
      const response = await createTemplateImage(formData);
      console.log(response.data);
      setAlert({
        visible: true,
        message: "TemplateImage added successfully!",
        type: "success",
      });
      console.log(alertM.message);
      handleCancel();

      fetchTemplateImagesData();
    } catch (error) {
      console.error("Error adding TemplateImage:", error);

      setAlert({
        visible: true,
        message: "Error adding TemplateImage. Please try again.",
        type: "error",
      });
      console.log(alertM.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEditTemplateImage = async (id) => {
    setIsEditModalOpen(false);
    console.log(formData);
    try {
      const response = await fetchTemplateImageById(id);
      setFormData(response.data);
      setIsEditModalOpen(true);
    } catch (error) {
      console.error("Error fetching TemplateImage data:", error);
    }
  };

  const handleSaveEditTemplateImage = async () => {
    if (!validateForm()) {
      return;
    }
    setIsEditModalOpen(false);
    setLoading(true);
    try {
      const response = await updateTemplateImage(formData.id, formData);
      console.log(response.data);
      setAlert({
        visible: true,
        message: "TemplateImage updated successfully!",
        type: "success",
      });
      console.log(alertM.message);

      handleCancel();
      fetchTemplateImagesData();
    } catch (error) {
      console.error("Error updating TemplateImage:", error);
      setAlert({
        visible: true,
        message: "Error adding TemplateImage. Please try again.",
        type: "error",
      });
      console.log(alertM.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTemplateImage = async () => {
    if (!templateImageToDelete) return;
    setIsDeleteModalOpen(false);
    setLoading(true);
    try {
      await deleteTemplateImage(templateImageToDelete.id);
      handleCancel();
      setAlert({
        visible: true,
        message: "TemplateImage deleted successfully!",
        type: "success",
      });
      console.log(alertM.message);
      fetchTemplateImagesData();
    } catch (error) {
      console.error("Error deleting TemplateImage:", error);
      setAlert({
        visible: true,
        message: "Error deleting TemplateImage. Please try again.",
        type: "error",
      });
      console.log(alertM.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteIconClick = (templateImage) => {
    setTemplateImageToDelete(templateImage);
    setIsDeleteModalOpen(true);
  };

  return (
    <div className="mainpage">
      {loading && "loading"}
      {!loading && (
        <div className="mainpage-container box-shadow">
          <div className="container-head p-15">
            <h2>Template Images</h2>
            <div className="btns">
              <span className="add-btn" onClick={toggleModal}>
                <IoIosAddCircleOutline />
                <p>Add TemplateImage</p>
              </span>
            </div>
          </div>

          <div className="houseState-content" style={{ overflowX: "auto" }}>
            <div className="table-container ">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>TemplateId</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {getCurrentPageBlocks().length > 0 ? (
                    getCurrentPageBlocks().map((item) => (
                      <tr key={item.id}>
                        <td className="text-center">{item.templateId}</td>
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
                            onClick={() => handleEditTemplateImage(item.id)}
                          />{" "}
                          <FaRegTrashAlt
                            onClick={() => handleDeleteIconClick(item)}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center">
                        No Template Images data found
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
              <h3>Add Template Image Url</h3>
              <span className="close-icon" onClick={toggleModal}>
                <ImCross />
              </span>
            </div>
            <div className="add-forms">
              <div className={`add-form ${errors.imageUrl ? "error" : ""}`}>
                <div className="form4">
                    <label>
                      Add Image<span className="error">*</span>
                    </label>
                    <div className="image-upload">
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png"
                        className="content-input-img"
                        onChange={handleFileChange}
                      />
                    </div>

                    {imageData.imageUrl && (
                      <div
                        className="image-preview"
                        style={{ display: "flex", alignItems: "center", marginTop: "10px" }}
                      >
                        <img
                          src={imageData.imageUrl}
                          alt="Preview"
                          style={{ width: "100px", height: "100px" }}
                        />
                        <MdDeleteForever
                          className="delete-icon"
                          style={{ cursor: "pointer", color: "red", marginLeft: "10px", fontSize: "24px" }}
                          onClick={handleRemoveImage}
                        />
                      </div>
                    )}
                  </div>
                 <div className="text-error">
                  {errors.imageUrl ? `${errors.imageUrl}` : ""}
                </div>
                <label htmlFor="name">templateId <span className="error">*</span> </label>
                <input
                  type="number"
                  name="templateId"
                  maxLength={50}
                  value={formData.templateId}
                  onChange={handleInputChange}
                  className={errors.templateId ? "input-error" : ""}
                />
               <div className="text-error">
                  {errors.templateId ? `${errors.templateId}` : ""}
                </div>
              </div>

              <div className="btn-container">
                <div className="addforbtns">
                  <div className="btn-cancel" onClick={toggleModal}>
                    Cancel
                  </div>
                  <button className="btn" onClick={handleAddTemplateImage}>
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
              <h3>Edit Template Image Url</h3>
              <span className="close-icon" onClick={toggleEditModal}>
                <ImCross />
              </span>
            </div>
            <div className="add-forms">
              <div className="add-form">
                <label htmlFor="name">ImageUrl <span className="error">*</span> </label>
                <input
                  type="text"
                  id="imageUrl"
                  name="imageUrl"
                  maxLength={50}
                  value={formData.imageUrl}
                  onChange={handleInputChange}
                  className={errors.imageUrl ? "input-error" : ""}
                />
              </div>
              <div className="add-form">
                <label htmlFor="name">templateId <span className="error">*</span></label>
                <input
                  type="number"
                  id="templateId"
                  name="templateId"
                  maxLength={50}
                  value={formData.templateId}
                  onChange={handleInputChange}
                  className={errors.templateId ? "input-error" : ""}
                />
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
                  {errors.activeStatus && (
                    <span className="error-message">{errors.activeStatus}</span>
                  )}
                </div>
              </div>

              <div className="btn-container">
                <div className="addforbtns">
                  <div className="btn-cancel" onClick={toggleEditModal}>
                    Cancel
                  </div>
                  <button
                    className="btn"
                    onClick={handleSaveEditTemplateImage}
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
            <h2>Are you sure you want to delete?</h2>
            <p>This action is permanent and cannot be undone.</p>

            <button onClick={handleDeleteTemplateImage} className="delete btn">
              Yes, Delete
            </button>
            <button className="btn-cancel" onClick={toggleDeleteModal}>
              No, Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateImages;
