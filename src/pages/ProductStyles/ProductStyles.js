import React, { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaSearch, FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { ImCross } from "react-icons/im";
import Pagination from "../../utils/Pagination";
import {
  getAllproductStyles,
  deleteproductStyle,
  updateproductStyle,
  createproductStyle,
} from "../../services/api";
import axios from "axios";

const ProductStyles = () => {
  const [stylesData, setStylesData] = useState([]);
  const [externalBrands, setExternalBrands] = useState([]);
  const [formData, setFormData] = useState({
    id: 0,
    styleID: 0,
    brandName: "",
    activeStatus: true,
    createdAt: "",
    modifiedAt: "",
    styleName: "",
    title: "",
    baseCategory: "",
    styleImage: "",
    sustainableStyle: false,
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const stylesPerPage = 10;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchProductStyles = async () => {
    setLoading(true);
    try {
      const res = await getAllproductStyles();
      setStylesData(res.data);
    } catch (err) {
      console.error("Error fetching product styles", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductStyles();
    axios
      .get("http://103.146.234.88:3001/api/SSActiveWearBrands")
      .then((res) => setExternalBrands(res.data));
  }, []);

  const toggleModal = (style = null, edit = false, del = false) => {
    setIsModalOpen(!isModalOpen);
    setIsEdit(edit);
    setIsDelete(del);
    if (style) {
      setFormData(style);
    } else {
      setFormData({
        id: 0,
        styleID: 0,
        brandName: "",
        activeStatus: true,
        createdAt: "",
        modifiedAt: "",
        styleName: "",
        title: "",
        baseCategory: "",
        styleImage: "",
        sustainableStyle: false,
      });
    }
  };

  const handleFormSubmit = async () => {
    setLoading(true);
    try {
      const data = {
        ...formData,
        createdAt: isEdit ? formData.createdAt : new Date().toISOString(),
        modifiedAt: new Date().toISOString(),
      };

      if (isDelete) {
        await deleteproductStyle(formData.id);
      } else if (isEdit) {
        await updateproductStyle(formData.id, data);
      } else {
        await createproductStyle(data);
      }

      fetchProductStyles();
      toggleModal();
    } catch (err) {
      console.error("Error saving product style", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredStyles = stylesData.filter((style) =>
    style.styleName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pageCount = Math.ceil(filteredStyles.length / stylesPerPage);
  const currentStyles = filteredStyles.slice(
    currentPage * stylesPerPage,
    currentPage * stylesPerPage + stylesPerPage
  );

  return (
    <div className="mainpage">
      {loading && "Loading..."}
      {!loading && (
        <div className="mainpage-container box-shadow">
          <div className="container-head p-15">
            <h2>Product Styles</h2>
            {/* <span className="add-btn" onClick={() => toggleModal()}>
              <IoIosAddCircleOutline />
              <p>Add Style</p>
            </span> */}
          </div>

          <div className="table-filters">
            <div className="search-filter">
              <label htmlFor="searchName">
                <FaSearch />
              </label>
              <input
                type="text"
                id="searchName"
                placeholder="Search Style Name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Style Name</th>
                  <th>Brand</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentStyles.length > 0 ? (
                  currentStyles.map((style) => (
                    <tr key={style.id}>
                      <td>{style.styleName}</td>
                      <td>{style.brandName}</td>
                      <td>{style.baseCategory}</td>
                      <td className="text-center">
                        <span
                          className={style.activeStatus ? "active" : "inactive"}
                        >
                          {style.activeStatus ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="text-center"> 
                        <FaEdit onClick={() => toggleModal(style, true)} />
                        <FaRegTrashAlt
                          onClick={() => toggleModal(style, false, true)}
                        />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">No styles found</td>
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
      )}

      {isModalOpen && (
        <div className="screen">
          <div className="screen-container">
            <div className="add-form-head">
              <h3>
                {isEdit
                  ? "Edit Style"
                  : isDelete
                  ? "Delete Style"
                  : "Add Style"}
              </h3>
              <span className="close-icon" onClick={() => toggleModal()}>
                <ImCross />
              </span>
            </div>

            <form
              className="add-forms"
              onSubmit={(e) => {
                e.preventDefault();
                handleFormSubmit();
              }}
            >
              {!isDelete && (
                <>
                  <div className="add-form w-50">
                    <label htmlFor="name">Brand Name</label>

                    <select
                      required
                      value={formData.brandName}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          brandName: e.target.value,
                        }))
                      }
                      readOnly

                    >
                      <option value="">Select Brand</option>
                      {externalBrands.map((b) => (
                        <option key={b.brandID} value={b.name}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="add-form w-50">
                    <label htmlFor="name">style Name</label>

                    <input
                      type="text"
                      value={formData.styleName}
                      placeholder="Style Name"
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          styleName: e.target.value,
                        }))
                      }
                      required
                      readOnly

                    />
                  </div>

                  <div className="add-form ">

                    <input
                      type="text"
                      value={formData.title}
                      placeholder="Title"
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                      readOnly
                    />
                  </div>

                  {/* <div className="add-form w-50">
                    <input
                      type="text"
                      value={formData.baseCategory}
                      placeholder="Base Category"
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          baseCategory: e.target.value,
                        }))
                      }
                    />
                  </div> */}
{/* 
                  <div className="add-form w-50">
                    <input
                      type="text"
                      value={formData.styleImage}
                      placeholder="Image URL"
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          styleImage: e.target.value,
                        }))
                      }
                    />
                  </div> */}

               

                  <div className="add-form">
                    <label htmlFor="activeStatus">Active Status:</label>
                    <div className="custom-radio-group">
                      <label className="custom-radio-label">
                        <input
                          type="radio"
                          value="true"
                          checked={formData.activeStatus === true}
                          onChange={() =>
                            setFormData((prev) => ({
                              ...prev,
                              activeStatus: true,
                            }))
                          }
                        />
                        Active
                      </label>
                      <label className="custom-radio-label">
                        <input
                          type="radio"
                          value="false"
                          checked={formData.activeStatus === false}
                          onChange={() =>
                            setFormData((prev) => ({
                              ...prev,
                              activeStatus: false,
                            }))
                          }
                        />
                        Inactive
                      </label>
                    </div>
                  </div>
                </>
              )}

              <div className="btn-container">
              <div className="addforbtns">
              <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => toggleModal()}
                >
                  Cancel

                </button>
                <button type="submit" className="btn">
                  {isDelete ? "Delete" : isEdit ? "Update" : "Add"}
                </button>
               
              </div>

              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductStyles;
