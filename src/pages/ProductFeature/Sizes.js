import React, { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaSearch, FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { RiSortAlphabetAsc, RiSortAlphabetDesc } from "react-icons/ri";
import Pagination from "../../utils/Pagination";
import Form1Modal from "../../utils/Forms/Form1Modal";
import {
  getAllSizes,
  createSize,
  //fetchSizeById,
  updateSize,
  deleteSize,
} from "../../services/api";

const Sizes = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sizesData, setSizesData] = useState([]);

  const [currentSize, setCurrentSize] = useState({
    id: 0,
    name: "",
    activeStatus: true,
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const sizesPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);

  const fetchSizesData = async () => {
    setLoading(true);
    try {
      const response = await getAllSizes();
      setSizesData(response.data);
    } catch (error) {
      console.error("Error fetching sizes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSizesData();
  }, []);

  const toggleModal = (size = null, edit = false, del = false) => {
    setIsModalOpen(!isModalOpen);
    setIsEdit(edit);
    setIsDelete(del);
    setCurrentSize(
      size || {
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

  const filteredSizes = sizesData
    .filter((size) =>
      size.name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortAscending
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  const pageCount = Math.ceil(filteredSizes.length / sizesPerPage);

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * sizesPerPage;
    const endIndex = startIndex + sizesPerPage;
    return filteredSizes.slice(startIndex, endIndex);
  };

  const handleFormSubmit = async (data) => {
    console.log("handleSubmit", data);
    //try handling with Form method,
    setLoading(true);
    try {
      if (isDelete) {
        await deleteSize(currentSize.id);
      } else if (isEdit) {
        await updateSize(currentSize.id, data);
      } else {
        await createSize(data);
      }
      fetchSizesData();
      toggleModal();
    } catch (error) {
      console.error(
        `Error ${
          isDelete ? "deleting" : isEdit ? "updating" : "creating"
        } size:`,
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
            <h2>Sizes</h2>
            <div className="btns">
              <span className="add-btn" onClick={toggleModal}>
                <IoIosAddCircleOutline />
                <p>Add Size</p>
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
                placeholder="Search Sizes"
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
                      Sizes{" "}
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
                        No Sizes found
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
          title={isDelete ? "Delete Size" : isEdit ? "Edit Size" : "Add Size"}
          name={!isDelete ? "Size" : ""}
          defaultValues={currentSize}
          setCurrentItem={setCurrentSize}
          onSubmitHandler={handleFormSubmit}
          onClose={() => toggleModal()}
          isEdit={isEdit}
          isDelete={isDelete}
        />
      )}
    </div>
  );
};

export default Sizes;
