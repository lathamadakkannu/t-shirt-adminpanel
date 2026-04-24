import React, { useState, useEffect } from "react";

import { FaEdit, FaRegTrashAlt } from "react-icons/fa";
import { CgCloseR } from "react-icons/cg";
import { ImCross } from "react-icons/im";
import { IoIosAddCircleOutline } from "react-icons/io";
import Loading from "../../../components/Loading/Loading";
import { createFAQ, deleteFAQById, getAllFAQs, updateFAQById } from "../../../services/api";

const FaqSection = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [faq, setFaq] = useState([]);
  const [formData, setFormData] = useState({
    id: 0,
    question: "",
    answer: "",
    createdDate: new Date().toISOString(),
    activeStatus: true,
  });
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    const fetchFaq = async () => {
      setLoading(true);
      try {
        const response = await getAllFAQs();
        setFaq(response.data || []);
      } catch (error) {
        console.error("Error fetching FAQs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFaq();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value === "true" ? true : value === "false" ? false : value,
    }));

    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const resetForm = () => {
    setFormData({
      id: 0,
      question: "",
      answer: "",
      createdDate: new Date().toISOString(),
      activeStatus: true,
    });
    setModalOpen(false);
    setIsEditing(false);
    setFormErrors({});
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.question) {
      errors.question = "Question is required";
    }
    if (!formData.answer) {
      errors.answer = "Answer is required";
    }
    if (formData.activeStatus === null) {
      errors.activeStatus = "Please select an active status";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      if (isEditing) {
        await updateFAQById(formData.id, formData);
        setFaq((prev) =>
          prev.map((item) => (item.id === formData.id ? { ...item, ...formData } : item))
        );
      } else {
        const response = await createFAQ(formData);
        setFaq((prev) => [...prev, response.data]);
      }
      resetForm();
    } catch (error) {
      console.error("Error saving FAQ:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setFormData(item);
    setModalOpen(true);
    setIsEditing(true);
  };

  const handleDeleteIconClick = (id) => {
    setDeleteId(id);
    setIsViewModalOpen(true);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setLoading(true);
    try {
      await deleteFAQById(deleteId);
      setFaq((prev) => prev.filter((item) => item.id !== deleteId));
      setIsViewModalOpen(false);
      setDeleteId(null);
    } catch (error) {
      console.error("Error deleting FAQ:", error);
    } finally {
      setLoading(false);
    }
  };

  const resetDeleteModal = () => {
    setDeleteId(null);
    setIsViewModalOpen(false);
  };

  const truncateDescription = (text, maxLength = 50) => {
  return text?.length > maxLength ? text.slice(0, maxLength) + "..." : text;
};


  return (
    <div className="content-management">
      {loading && <Loading />}
      {!loading && (
        <div className="content-management-container">
          <div className="container-head p-15">
            <h1>Faq Section</h1>
            <div className="btns">
              {faq.length < 10 && (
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
                    <th>Question</th>
                    <th>Answer</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {faq.length > 0 ? (
                    faq.map((item) => (
                      <tr key={item.id}>
                        <td>{item.question}</td>
                        <td>{truncateDescription(item.answer)}</td>

                        <td>
                          <p className={item.activeStatus ? "active" : "inactive"}>
                            {item.activeStatus ? "Active" : "Inactive"}
                          </p>
                        </td>
                        <td className="text-center">
                          <FaEdit onClick={() => handleEdit(item)} />
                          <FaRegTrashAlt onClick={() => handleDeleteIconClick(item.id)} />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">
                        No FAQ data available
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

      {modalOpen && (
        <div className="slide">
          <div className="slide-container">
            <div className="slide-content">
              <div className="slide-content-head">
                <h2>{isEditing ? "Edit FAQ" : "Add FAQ"}</h2>
                <CgCloseR onClick={resetForm} className="close-modal-btn" />
              </div>
              <div className="slide-content-details">
                <form className="form" onSubmit={handleSubmit}>
                  <div className="form-inputs ">
                    <div className={`input-box input-box100 ${formErrors.question ? "error" : ""}`}>
                      <label htmlFor="question">
                        Question <span className="error">*</span>
                      </label>
                      <input
                        type="text"
                        name="question"
                        value={formData.question}
                        placeholder="Question"
                        onChange={handleInputChange}
                        maxLength={100}
                      />
                      {/* {formErrors.question && <small className="error-msg">{formErrors.question}</small>} */}
                    </div>

                    <div className={`input-box input-box100 ${formErrors.answer ? "error" : ""}`}>
                      <label htmlFor="answer">
                        Answer <span className="error">*</span>
                      </label>
                      <textarea
                        name="answer"
                        value={formData.answer}
                        placeholder="Answer"
                        rows={4}
                        onChange={handleInputChange}
                        maxLength={500}
                      />
                      {/* {formErrors.answer && <small className="error-msg">{formErrors.answer}</small>} */}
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
                      {/* {formErrors.activeStatus && (
                        <small className="error-msg">{formErrors.activeStatus}</small>
                      )} */}
                    </div>
                  </div>

                  <div className="form-btns-container">
                    <div className="alert-msg">
                      <span className="error">*</span> is mandatory.
                    </div>
                    <div className="form-btns">
                      <button type="button" onClick={resetForm} className="btn-cancel">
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

export default FaqSection;
