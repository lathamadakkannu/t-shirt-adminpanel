import React, { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaSearch, FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { RiSortAlphabetAsc, RiSortAlphabetDesc } from "react-icons/ri";
import Pagination from "../../utils/Pagination";
import Form1Modal from "../../utils/Forms/Form1Modal";
import {
  getAllRoles,
  createRole,
  //fetchRoleById,
  updateRole,
  deleteRole,
} from "../../services/api";

const Roles = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rolesData, setRolesData] = useState([]);
  const [currentRole, setCurrentRole] = useState({
    id: 0,
    name: "",
    activeStatus: true,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const rolesPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);

  const fetchRolesData = async () => {
    setLoading(true);
    try {
      const response = await getAllRoles();
      setRolesData(response.data);
    } catch (error) {
      console.error("Error fetching roles:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRolesData();
  }, []);

  const toggleModal = (role = null, edit = false, del = false) => {
    setIsModalOpen(!isModalOpen);
    setIsEdit(edit);
    setIsDelete(del);
    setCurrentRole(
      role || {
        id: 0,
        name: "",
        activeStatus: true, // Default active status to true for new roles
      }
    );
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };

  const handleSortByName = () => setSortAscending(!sortAscending);

  const filteredRoles = rolesData
    .filter((role) =>
      role.name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortAscending
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  const pageCount = Math.ceil(filteredRoles.length / rolesPerPage);

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * rolesPerPage;
    const endIndex = startIndex + rolesPerPage;
    return filteredRoles.slice(startIndex, endIndex);
  };

  const handleFormSubmit = async (data) => {
    console.log("handleSubmit", data);
    //try handling with Form method,
    setLoading(true);
    try {
      if (isDelete) {
        await deleteRole(currentRole.id);
      } else if (isEdit) {
        await updateRole(currentRole.id, data);
      } else {
        await createRole(data);
      }
      fetchRolesData();
      toggleModal();
    } catch (error) {
      console.error(
        `Error ${
          isDelete ? "deleting" : isEdit ? "updating" : "creating"
        } role:`,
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
            <h2>Roles</h2>
            <div className="btns">
              <span className="add-btn" onClick={toggleModal}>
                <IoIosAddCircleOutline />
                <p>Add Role</p>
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
                      Roles{" "}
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
                        No Roles found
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
          title={isDelete ? "Delete Role" : isEdit ? "Edit Role" : "Add Role"}
          name={!isDelete ? "Role Name" : ""}
          defaultValues={currentRole}
          setCurrentItem={setCurrentRole}
          onSubmitHandler={handleFormSubmit}
          onClose={() => toggleModal()}
          isEdit={isEdit}
          isDelete={isDelete}
        />
      )}
    </div>
  );
};

export default Roles;
