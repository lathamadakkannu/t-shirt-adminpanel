import React, { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaSearch, FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { RiSortAlphabetAsc, RiSortAlphabetDesc } from "react-icons/ri";
import Pagination from "../../utils/Pagination";
import Form1Modal from "../../utils/Forms/Form1Modal";
import {
  getAllNecklines,
  createNeckline,
  //fetchNecklineById,
  updateNeckline,
  deleteNeckline,
} from "../../services/api";

const Necklines = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [necklinesData, setNecklinesData] = useState([]);

  const [currentNeckline, setCurrentNeckline] = useState({
    id: 0,
    name: "",
    activeStatus: true,
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const necklinesPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);

  const fetchNecklinesData = async () => {
    setLoading(true);
    try {
      const response = await getAllNecklines();
      setNecklinesData(response.data);
    } catch (error) {
      console.error("Error fetching necklines:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNecklinesData();
  }, []);

  const toggleModal = (neckline = null, edit = false, del = false) => {
    setIsModalOpen(!isModalOpen);
    setIsEdit(edit);
    setIsDelete(del);
    setCurrentNeckline(
      neckline || {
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

  const filteredNecklines = necklinesData
    .filter((neckline) =>
      neckline.name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortAscending
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  const pageCount = Math.ceil(filteredNecklines.length / necklinesPerPage);

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * necklinesPerPage;
    const endIndex = startIndex + necklinesPerPage;
    return filteredNecklines.slice(startIndex, endIndex);
  };

  const handleFormSubmit = async (data) => {
    console.log("handleSubmit", data);
    setLoading(true);
    try {
      if (isDelete) {
        await deleteNeckline(currentNeckline.id);
      } else if (isEdit) {
        await updateNeckline(currentNeckline.id, data);
      } else {
        await createNeckline(data);
      }
      fetchNecklinesData();
      toggleModal();
    } catch (error) {
      console.error(
        `Error ${
          isDelete ? "deleting" : isEdit ? "updating" : "creating"
        } neckline:`,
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
            <h2>Necklines</h2>
            <div className="btns">
              <span className="add-btn" onClick={toggleModal}>
                <IoIosAddCircleOutline />
                <p>Add Neckline</p>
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
                placeholder="Search Role Names"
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
                      Necklines{" "}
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
                        No Necklines data found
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
            isDelete
              ? "Delete Neckline"
              : isEdit
              ? "Edit Neckline"
              : "Add Neckline"
          }
          name={!isDelete ? "Neckline Name" : ""}
          defaultValues={currentNeckline}
          setCurrentItem={setCurrentNeckline}
          onSubmitHandler={handleFormSubmit}
          onClose={() => toggleModal()}
          isEdit={isEdit}
          isDelete={isDelete}
        />
      )}
    </div>
  );
};

export default Necklines;
