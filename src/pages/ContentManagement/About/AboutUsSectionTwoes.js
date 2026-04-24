import React, { useState, useEffect } from "react";
import {
  getAllAboutUsSectionTwoes,
  createAboutUsSectionTwo,
  updateAboutUsSectionTwo,
  deleteAboutUsSectionTwo,
  deleteWebImage,
  uploadWebImage,
} from "../../../services/api";
import { FaEdit, FaRegTrashAlt } from "react-icons/fa";
import { CgCloseR } from "react-icons/cg";
import { useDispatch } from "react-redux";
import { ImCross } from "react-icons/im";
import { IoIosAddCircleOutline } from "react-icons/io";
import { MdDeleteForever } from 'react-icons/md';
import Loading from "../../../components/Loading/Loading";


const AboutUsSectionTwoes = () => {
    const dispatch = useDispatch();
  const [modalOpen, setModalOpen] = useState(false);

  const [aboutTwoes, setAboutTwoes] = useState([]);
  const [formData, setFormData] = useState({
    id: 0,
    heading: "",
    description: "",
    imageUrl: null,
    displayOrder: 0,
    activeStatus: true,
  });

  const [imageData, setImageData] = useState({
    image: null,
    imageUrl: null,
    fileName: null,
  });
  
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formErrors, setFormErrors] = useState({}); 

  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);


  // Fetch all AboutUs Twoes

   useEffect(() => {
        const fetchAboutTwo = async () => {
          setLoading(true);
          try {
            const response = await getAllAboutUsSectionTwoes();
            setAboutTwoes(response.data || []);
          } catch (error) {
            console.error("Error fetching About Us Twoes:", error);
          } finally {
            setLoading(false);
          }
        };
    
        fetchAboutTwo();
      }, []);


  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : name === "activeStatus"
          ? value === "true"
          : value,
    }));

    setFormErrors((prev) => ({ ...prev, [name]: "" }));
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

      setFormErrors(prev => ({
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


  const resetForm = () => {
    setFormData({
      id: 0,
      heading: "",
      description: "",
      imageUrl: "",
      displayOrder: 0,
      activeStatus: true,
    });
      setImageData({
      image: null,
      imageUrl: null,
      fileName: null,
    });
    setModalOpen(false);
    setIsEditing(false);
    setFormErrors({});
  };

  // Form validation
  const validateForm = () => {
    const errors = {};
    if (!formData.heading) {
      errors.heading = "Heading is required";
    }
    if (!formData.displayOrder || formData.displayOrder <= 0) {
      errors.displayOrder = "Display Order must be a positive number";
    }
     else if (formData.displayOrder.toString().length > 5) {
      errors.displayOrder = "Display Order cannot exceed 5 digits";
    }

    if (!formData.description) {
      errors.description = "Description is required";
    }
    if (!formData.imageUrl ) {
      errors.imageUrl = "Valid Image URL is required";
    }
    if (formData.activeStatus === null) {
      errors.activeStatus = "Please select an active status";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0; 
  };

  // Add or Update a data
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return; 
    }

     setLoading(true);

    try {
      if (isEditing) {
        await updateAboutUsSectionTwo(formData.id, formData);
        setAboutTwoes((prev) =>
          prev.map((data) =>
            data.id === formData.id ? { ...data, ...formData } : data
          )
        );
      } else {
        const response = await createAboutUsSectionTwo(formData);
        setAboutTwoes((prev) => [...prev, response.data]);
      }
      resetForm();
    } catch (error) {
      console.error("Error saving data:", error);
    }
     finally {
      setLoading(false);
    }
  };


  // Edit a data
  const handleEdit = (data) => {
    setFormData(data);
     setImageData({
      image: null,
      imageUrl: data.imageUrl || null,
      fileName: null,
    });
    setModalOpen(true);
    setIsEditing(true);
  };

  const handleDelete = async () => {
     if (!deleteId) return;

    setLoading(true);
    try {
        await deleteAboutUsSectionTwo(deleteId);
        setAboutTwoes((prev) => prev.filter((data) => data.id !== deleteId));
        setIsViewModalOpen(false);
        setDeleteId(null); 
    } catch (error) {
      console.error("Error deleting data:", error);
    }
     finally {
      setLoading(false);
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
    <div className="content-management">
      {loading && <Loading />}
      {!loading && (

        <div className="content-management-container">
        
          <div className="container-head p-15">
            <h1>About Us Section Twoes</h1>
              <div className="btns">
               {aboutTwoes.length < 3 && (
                  <span className="add-btn" onClick={() => setModalOpen(true)}>
                    <IoIosAddCircleOutline />
                    <p>Add</p>
                  </span>
                )}

              </div>
          </div>
          
          <div className="content-management-content">
            <div className="content-management-table table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Heading</th>
                    <th>Description</th>
                    {/* <th>Display Order</th> */}
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {aboutTwoes.length > 0 ? (
                      aboutTwoes.map((data) => (
                        <tr key={data.id}>
                          <td>{data.heading}</td>
                          <td>{data.description}</td>
                          {/* <td  className="text-center">{data.displayOrder}</td> */}
                          <td>
                            <p
                              className={data.activeStatus ? "active" : "inactive"}
                            >
                              {data.activeStatus ? "Active" : "Inactive"}
                            </p>
                          </td>
                          <td  className="text-center">
                            <FaEdit onClick={() => handleEdit(data)} />
                            <FaRegTrashAlt onClick={() => handleDeleteIconClick(data.id)} />

                          </td>
                        </tr>
                    ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center">
                          No Section data
                        </td>
                      </tr>
                    )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {isViewModalOpen && (
        <div className="screen">
          <div className="screen-container delete-popup">
            <div className="add-form-head">
              <h3>Confirm Deletion</h3>
              <span className="close-icon" onClick={resetDeleteModal}>
                <ImCross />
              </span>
            </div>
            <div className="close-form">
              <h2>Are you sure you want to delete?</h2>
              <p>This action is permanent and cannot be undone.</p>
              <div className="btn-container">
                <div className="addforbtns">
                  <button className="delete btn" onClick={handleDelete}>
                    Yes, Delete
                  </button>
                  <button className="btn-cancel" onClick={resetDeleteModal}>
                    No, Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* Conditionally Render Slide/Modal */}
      {modalOpen && (
        <div className="slide">
          <div className="slide-container">
            <div className="slide-content">
              <div className="slide-content-head">
                <h2>{isEditing ? "Edit About Section Twoes" : "Add New About Section Twoes"}</h2>
            
                <CgCloseR onClick={resetForm} className="close-modal-btn"/>
              </div>
              <div className="slide-content-details">
                <form className="form" onSubmit={handleSubmit}>
                  <div className="form-inputs">
                  <div className={`input-box ${formErrors.heading ? "error" : ""}`}>
                      <label htmlFor="heading">
                        Heading <span className="error">*</span>
                      </label>
                      <input
                        type="text"
                        name="heading"
                        value={formData.heading}
                        placeholder="Heading"
                        onChange={handleInputChange}
                        maxLength={50}
                      />
                    </div>
                    <div className={`input-box ${formErrors.displayOrder ? "error" : ""}`}>
                      <label htmlFor="displayOrder">
                        Display Order <span className="error">*</span>
                      </label>
                      <input
                        type="number"
                        name="displayOrder"
                        value={formData.displayOrder}
                        placeholder="Display Order"
                        onChange={handleInputChange}
                        //max={9999}
                      />
                    </div>
                    <div className={`input-box input-box100 ${formErrors.description ? "error" : ""}`}>
                      <label htmlFor="description">
                        Description <span className="error">*</span>
                      </label>
                      <textarea
                        name="description"
                        value={formData.description}
                        placeholder="Description"
                        rows={4}
                        onChange={handleInputChange}
                        maxLength={500}
                      />
                    </div>

                    <div className={`input-box input-box100 ${formErrors.imageUrl ? "error" : ""}`}>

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
                    </div>

                    <div className="input-box">
                      <label htmlFor="activeStatus">
                        Active Status <span className="error">*</span>
                      </label>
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
                    </div>
                  </div>

                  <div className="form-btns-container">
                    <div className="alert-msg">
                      <span className="error">*</span> is mandatory.
                    </div>
                    <div className="form-btns">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="btn-cancel"
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn">
                        {isEditing ? "Save" : "Save"}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AboutUsSectionTwoes;
