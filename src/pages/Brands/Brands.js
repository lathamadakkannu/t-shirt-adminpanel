import React, { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaSearch, FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { RiSortAlphabetAsc, RiSortAlphabetDesc } from "react-icons/ri";
import { ImCross } from "react-icons/im";
import Pagination from "../../utils/Pagination";
import {
  getAllBrands,
  createBrands,
  updateBrand,
  deleteBrand,
} from "../../services/api";
import axios from "axios";
import { useDispatch } from "react-redux";
import "./BrandSelect.scss";

const Brands = () => {
  const dispatch = useDispatch();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [brandsData, setBrandsData] = useState([]);
  const [externalBrands, setExternalBrands] = useState([]);
  const [formData, setFormData] = useState({
    id: 0,
    brandId: 0,
    name: "",
    image: "",
    noeRetailing: false,
    activeProducts: 0,
    activeStatus: true,
    createdAt: "",
    modifiedAt: "",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const brandsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);

  const fetchBrandsData = async () => {
    setLoading(true);
    try {
      const response = await getAllBrands();
      setBrandsData(response.data);
    } catch (error) {
      console.error("Error fetching brands:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrandsData();
  }, []);

  useEffect(() => {
    axios
      .get("http://103.146.234.88:3001/api/SSActiveWearBrands")
      .then((res) => setExternalBrands(res.data));
  }, []);

  const toggleModal = (brand = null, edit = false, del = false) => {
    setIsModalOpen(!isModalOpen);
    setIsEdit(edit);
    setIsDelete(del);
    if (brand) {
      setFormData(brand);
    } else {
      setFormData({
        id: 0,
        brandId: 0,
        name: "",
        image: "",
        noeRetailing: false,
        activeProducts: 0,
        activeStatus: true,
        createdAt: "",
        modifiedAt: "",
      });
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };

  const handleSortByName = () => setSortAscending(!sortAscending);

  const filteredBrands = brandsData
    .filter((brand) =>
      brand.name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortAscending
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  const pageCount = Math.ceil(filteredBrands.length / brandsPerPage);

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * brandsPerPage;
    const endIndex = startIndex + brandsPerPage;
    return filteredBrands.slice(startIndex, endIndex);
  };

  const handleFormSubmit = async (data) => {
    setLoading(true);
    try {
      if (isDelete) {
        await deleteBrand(formData.id);
      } else if (isEdit) {
        await updateBrand(formData.id, formData);
      } else {
        await createBrands({
          ...formData,
          createdAt: new Date().toISOString(),
          modifiedAt: new Date().toISOString(),
        });
      }
      fetchBrandsData();
      toggleModal();
    } catch (error) {
      console.error("Error saving brand:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleActiveStatusChange = (e) => {
    const value = e.target.value === "true";
    setFormData((prev) => ({ ...prev, activeStatus: value }));
  };

  return (
    <div className="mainpage">
      {loading && "Loading..."}
      {!loading && (
        <div className="mainpage-container box-shadow">
          <div className="container-head p-15">
            <h2>Brands</h2>
            <div className="btns">
              <span className="add-btn" onClick={() => toggleModal()}>
                <IoIosAddCircleOutline />
                <p>Add Brand</p>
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
                placeholder="Search Brand Names"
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
                      Brands {sortAscending ? <RiSortAlphabetAsc /> : <RiSortAlphabetDesc />}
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
                          <p className={item.activeStatus ? "active" : "inactive"}>
                            {item.activeStatus ? "Active" : "Inactive"}
                          </p>
                        </td>
                        <td className="text-center">
                          <FaEdit onClick={() => toggleModal(item, true)} />
                          <FaRegTrashAlt onClick={() => toggleModal(item, false, true)} />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center">
                        No Brands found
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
        <div className="screen">
          <div className="screen-container">
            <div className="add-form-head">
              <h3>
                {isEdit
                  ? "Edit Brand"
                  : isDelete
                  ? "Delete Brand"
                  : "Add Brand"}
              </h3>
              <span className="close-icon" onClick={() => toggleModal()}>
                <ImCross />
              </span>
            </div>
            <form
              className="add-forms"
              onSubmit={(e) => {
                e.preventDefault();
                handleFormSubmit(formData);
              }}
            >
              {!isDelete && !isEdit && (
                <select
                  value={formData.brandId || ""}
                  onChange={(e) => {
                    const selected = externalBrands.find(
                      (b) => b.brandID === Number(e.target.value)
                    );
                    if (selected) {
                      setFormData({
                        id: 0,
                        brandId: selected.brandID,
                        name: selected.name,
                        image: selected.image,
                        noeRetailing: selected.noeRetailing,
                        activeProducts: selected.activeProducts,
                        activeStatus: true,
                        createdAt: new Date().toISOString(),
                        modifiedAt: new Date().toISOString(),
                      });
                    }
                  }}
                >
                  <option value="">Select brand</option>
                  {externalBrands.map((b) => (
                    <option key={b.brandID} value={b.brandID}>
                      {b.name}
                    </option>
                  ))}
                </select>
              )}

              <input
                type="text"
                value={formData.name}
                placeholder="Brand Name"
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                required
                readOnly
              />

            

              {isEdit && (
                <div className="add-form">
                  <label>Active Status:</label>
                  <div className="custom-radio-group">
                    <label className="custom-radio-label">
                      <input
                        type="radio"
                        value="true"
                        checked={formData.activeStatus === true}
                        onChange={handleActiveStatusChange}
                      /> Active
                    </label>
                    <label className="custom-radio-label">
                      <input
                        type="radio"
                        value="false"
                        checked={formData.activeStatus === false}
                        onChange={handleActiveStatusChange}
                      /> Inactive
                    </label>
                  </div>
                </div>
              )}

              <div className="modal-actions">
                <button type="submit" className="submit-btn">
                  {isDelete ? "Delete" : isEdit ? "Update" : "Add"}
                </button>
                <button
                  type="button"
                  onClick={() => toggleModal()}
                  className="cancel-btn"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Brands;
