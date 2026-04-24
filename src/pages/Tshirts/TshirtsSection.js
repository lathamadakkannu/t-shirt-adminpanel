import React, { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaSearch, FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { RiSortAlphabetAsc, RiSortAlphabetDesc } from "react-icons/ri";
import Pagination from "../../utils/Pagination";
import Form1Modal from "../../utils/Forms/Form1Modal";
import {
  getAllTshirts,
  createTshirt,
  //fetchTshirtById,
  updateTshirt,
  deleteTshirt,
} from "../../services/api";
import {  NavLink } from "react-router-dom";

const TshirtsSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tShirtsData, setTshirtsData] = useState([]);

  const [currentTshirt, setCurrentTshirt] = useState({
    id: 0,
    name: "",
    activeStatus: true,
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const tShirtsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);

  const fetchTshirtsData = async () => {
    setLoading(true);
    try {
      const response = await getAllTshirts();
      setTshirtsData(response.data);
    } catch (error) {
      console.error("Error fetching tShirts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTshirtsData();
  }, []);

  const toggleModal = (tShirt = null, edit = false, del = false) => {
    setIsModalOpen(!isModalOpen);
    setIsEdit(edit);
    setIsDelete(del);
    setCurrentTshirt(
      tShirt || {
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

  const filteredTshirts = tShirtsData
    .filter((tShirt) =>
      tShirt.name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortAscending
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  const pageCount = Math.ceil(filteredTshirts.length / tShirtsPerPage);

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * tShirtsPerPage;
    const endIndex = startIndex + tShirtsPerPage;
    return filteredTshirts.slice(startIndex, endIndex);
  };

  const handleFormSubmit = async (data) => {
    console.log("handleSubmit", data);
    setLoading(true);
    try {
      if (isDelete) {
        await deleteTshirt(currentTshirt.id);
      } else if (isEdit) {
        await updateTshirt(currentTshirt.id, data);
      } else {
        await createTshirt(data);
      }
      fetchTshirtsData();
      toggleModal();
    } catch (error) {
      console.error(
        `Error ${
          isDelete ? "deleting" : isEdit ? "updating" : "creating"
        } tShirt:`,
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
            <h2>Tshirts</h2>
            <div className="btns">
              <NavLink to="AddTshirt" className="add-btn">
                <IoIosAddCircleOutline />
                <p>Add Tshirtss</p>
              </NavLink>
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
                placeholder="Search Tshirts"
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
                      Tshirts{" "}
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
                        No Tshirts found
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
            isDelete ? "Delete Tshirt" : isEdit ? "Edit Tshirt" : "Add Tshirt"
          }
          name={!isDelete ? "Tshirt Name" : ""}
          defaultValues={currentTshirt}
          setCurrentItem={setCurrentTshirt}
          onSubmitHandler={handleFormSubmit}
          onClose={() => toggleModal()}
          isEdit={isEdit}
          isDelete={isDelete}
        />
      )}
    </div>
  );
};

export default TshirtsSection;
