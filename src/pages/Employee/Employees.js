import React, { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaSearch, FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { RiSortAlphabetAsc, RiSortAlphabetDesc } from "react-icons/ri";
import Form2Modal from "../../utils/Forms/Form2Modal";
import Pagination from "../../utils/Pagination";
import { MdOutlineRemoveRedEye } from "react-icons/md";

import {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
  getUsersByRole, 
} from "../../services/api";
import Loading from "../../components/Loading/Loading";

const Employees = () => {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [employeesData, setEmployeesData] = useState([]);
  const [rolesData, setRolesData] = useState([]); 

  const [currentEmployee, setCurrentEmployee] = useState({
    id: 0,
    name: "",
    roleId: 0,
    emailId: "",
    mobileNo: "",
    otp: "",
    password: "",
    activeStatus: true,
    createdDate: new Date().toISOString(),
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortAscending, setSortAscending] = useState(true);
  const employeesPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);
  
  // const fetchEmployeesData = async () => {
  //   setLoading(true);
  //   try {
  //     const response = await getUsersByRole(2);
  //     setEmployeesData(response.data);
  //     console.log("Employees Data", response.data);
  //   } catch (error) {
  //     console.error("Error fetching Employees data:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // useEffect(() => {
  //   fetchEmployeesData();
  // }, []);


    const fetchEmployeesData = async () => {
    setLoading(true);
    try {
      const [response1, response2] = await Promise.all([
        getUsersByRole(1),
        getUsersByRole(2),
      ]);

      const combinedData = [...response1.data, ...response2.data];
      setEmployeesData(combinedData);
      console.log("Employees Data", combinedData);
    } catch (error) {
      console.error("Error fetching Employees data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployeesData();
  }, []);


  const toggleModal = (employee = null, edit = false, del = false) => {
    setIsModalOpen(!isModalOpen);
    setIsEdit(edit);
    setIsDelete(del);
    setCurrentEmployee(
      employee || {
        id: 0,
        name: "",
        roleId: 0,
        emailId: "",
        mobileNo: "",
        otp: "",
        password: "",
        activeStatus: true, 
      }
    );
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };

  const handleSortByName = () => setSortAscending(!sortAscending);

  const filteredEmployees = employeesData
    .filter((employee) =>
      employee.name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) =>
      sortAscending
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );

  const pageCount = Math.ceil(filteredEmployees.length / employeesPerPage);

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * employeesPerPage;
    const endIndex = startIndex + employeesPerPage;
    return filteredEmployees.slice(startIndex, endIndex);
  };

  const handleFormSubmit = async (data) => {
    console.log("handleSubmit", data);
    setLoading(true);
    try {
      if (isDelete) {
        await deleteUser(currentEmployee.id);
      } 
      else if (isEdit) {
        await updateUser(currentEmployee.id, data);
      } else {
        await createUser(data);
      }
      fetchEmployeesData();
      toggleModal();
    } catch (error) {
      console.error(
        `Error ${
          isDelete ? "deleting" : isEdit ? "updating" : "creating"
        } employee:`,
        error
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mainpage">
      {loading && <Loading />}
      {!loading && (
        <div className="mainpage-container box-shadow">
          <div className="container-head p-15">
            <h2>Employees Data</h2>
            <div className="btns">
              <span className="add-btn" onClick={toggleModal}>
                <IoIosAddCircleOutline />
                <p>Add Employee</p>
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
                placeholder="Search Employee Names"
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
                      Name{" "}
                      {sortAscending ? (
                        <RiSortAlphabetAsc />
                      ) : (
                        <RiSortAlphabetDesc />
                      )}
                    </th>
                  
                    <th>Email</th>
                    <th>Mobile-No</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {getCurrentPageBlocks().length > 0 ? (
                    getCurrentPageBlocks().map((item) => (
                      <tr key={item.id}>
                        <td className="text-left">{item.name}</td>
                        <td className="text-left">{item.emailId}</td>
                        <td className="text-center">{item.mobileNo}</td>
                  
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
                      <td colSpan="5" className="text-center">
                        No Employees found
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
        <Form2Modal
          title={
            isDelete
              ? "Delete Employee"
              : isEdit
              ? "Edit Employee"
              : "Add Employee"
          }
          name={!isDelete ? "Employee Name" : ""}
          defaultValues={currentEmployee}
          setCurrentItem={setCurrentEmployee}
          onSubmitHandler={handleFormSubmit}
          onClose={() => toggleModal()}
          isEdit={isEdit}
          isDelete={isDelete}
        />
      )}
    </div>
  );
};
export default Employees;
