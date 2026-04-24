import React, { useEffect, useState } from "react";
import { IoIosAddCircleOutline } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import {
  getAllUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
  getAllRoles,
  getUsersByRole,
} from "../../services/api";
import { FaSearch, FaRegTrashAlt, FaEdit } from "react-icons/fa";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { RiSortAlphabetAsc, RiSortAlphabetDesc } from "react-icons/ri";
import { ImCross } from "react-icons/im";
import Pagination from "../../utils/Pagination";
import Loading from "../../components/Loading/Loading";

const Customers = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
    
  const [loading, setLoading] = useState(false);
  
  const [alertM, setAlert] = useState({
    visible: false,
    message: "",
    type: "",
  });
  
  const [sortAscending, setSortAscending] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const customersPerPage = 10;
  const [currentPage, setCurrentPage] = useState(0);
  const [customerData, setCustomerData] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);

  const [rolesData, setRolesData] = useState([]);
  
  const [formData, setFormData] = useState({
    id: 0,
    name: "",
    emailId: "",
    mobileNo: "",
    otp: "",
    password: "",
    roleId: 0,        
    activeStatus: true,
    createdDate: new Date().toISOString(),
  });

  const [errors, setErrors] = useState({
    name: "",
    emailId: "",
    mobileNo: "",
    otp: "",
    password: "",
    roleId: "",
  });

  // Fetch Customers with roleId = 3
  const fetchCustomersData = async () => {
    setLoading(true);
    try {
      const response = await getUsersByRole(3); 
      setCustomerData(response.data);
      console.log("Customers Data", response.data);
    } catch (error) {
      console.error("Error fetching Customers data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomersData();
  }, []);


  const toggleModal = () => {
  setIsModalOpen(!isModalOpen);

  if (isModalOpen) {
    setFormData({
      id: 0,
      name: "",
      emailId: "",
      mobileNo: "",
      otp: "",
      password: "",
      roleId: 0,
      activeStatus: true,
    });
    setErrors({
      name: "",
      emailId: "",
      mobileNo: "",
      otp: "",
      password: "",
      roleId: "",
    });
  }
  };

  const toggleEditModal = () => {
    setIsEditModalOpen(!isEditModalOpen);

    if (isEditModalOpen) {
      setFormData({
        id: 0,
        name: "",
        emailId: "",
        mobileNo: "",
        otp: "",
        password: "",
        roleId: 0,
        activeStatus: true,
      });
      setErrors({
        name: "",
        emailId: "",
        mobileNo: "",
        otp: "",
        password: "",
        roleId: "",
      });
      fetchCustomersData();
    }
  };

  const toggleDeleteModal = () => {
    setIsDeleteModalOpen(!isDeleteModalOpen);
    setCustomerToDelete(null);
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

  const validateForm = () => {
    let formErrors = {
      name: "",
      emailId: "",
      mobileNo: "",
      otp: "",
      password: "",
      roleId: "",
      activeStatus: "",
    };
    let valid = true;

    if (formData.name.trim() === "") {
      formErrors.name = "Customer name is required";
      valid = false;
    }

    if (formData.emailId.trim() === "") {
      formErrors.emailId = "Email ID is required";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailId.trim())) {
      formErrors.emailId = "Invalid email format";
      valid = false;
    }

    if (formData.mobileNo.trim() === "") {
      formErrors.mobileNo = "Mobile number is required";
      valid = false;
    } else if (!/^\d{10}$/.test(formData.mobileNo.trim())) {
      formErrors.mobileNo = "Invalid mobile number. It should be 10 digits long.";
      valid = false;
    }

  if (formData.otp.trim() === "") {
    formErrors.otp = "OTP is required";
    valid = false;
  } else if (!/^(?:[1-9]\d{3}|[1-9]\d{5})$/.test(formData.otp.trim())) {
    formErrors.otp = "OTP must be a positive 4 or 6 digit number";
    valid = false;
  }

  if (formData.password.trim() === "") {
    formErrors.password = "Password is required";
    valid = false;
  } else if (formData.password.trim().length < 6) {
    formErrors.password = "Password must be at least 6 characters or numbers";
    valid = false;
  }


    if (!formData.roleId || formData.roleId === 0) {
      formErrors.roleId = "Please select a role";
      valid = false;
    }

    if (formData.activeStatus === null || formData.activeStatus === undefined) {
      formErrors.activeStatus = "Please select a status";
      valid = false;
    }

    setErrors(formErrors);
    return valid;
  };

  const handleSortByName = () => {
    setSortAscending(!sortAscending);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(0);
  };
  console.log(customerData);

  const filteredCustomers = (customerData || [])
    .filter(
      (customer) =>
        customer.name &&
        customer.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortAscending) {
        return a.name.localeCompare(b.name); 
      } else {
        return b.name.localeCompare(a.name); 
      }
    });

    const fetchRolesData = async () => {
    setLoading(true);
    try {
      const response = await getAllRoles();

      setRolesData(response.data);
    } catch (error) {
      console.error("Error fetching Roles data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRolesData();
  }, []);

  const handleAddCustomer = async () => {
    const isValid = validateForm();
    if (!isValid) return;
    setIsModalOpen(false);

    setLoading(true);
    try {
      const response = await createUser(formData);
      console.log(response.data);
      setAlert({
        visible: true,
        message: "Customer data added successfully!",
        type: "success",
      });
      console.log(alertM.message);
      handleCancel();

      fetchCustomersData();
    } catch (error) {
      console.error("Error adding Customer data:", error);

      setAlert({
        visible: true,
        message: "Error adding Customer Data. Please try again.",
        type: "error",
      });
      console.log(alertM.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEditCustomer = async (id) => {
    setIsEditModalOpen(false);
    console.log(formData);
    try {
      const response = await getUserById(id);
      setFormData(response.data);
      setIsEditModalOpen(true);
    } catch (error) {
      console.error("Error fetching Customer details:", error);
    }
  };

  console.log(formData);

  const handleSaveEditCustomer = async (e) => {
     e.preventDefault(); 

    if (!validateForm()) {
      return;
    }
    //setIsEditModalOpen(false);
    setLoading(true);
    try {
      const response = await updateUser(formData.id, formData);
      console.log(response.data);
      setAlert({
        visible: true,
        message: "Customer data updated successfully!",
        type: "success",
      });
      console.log(alertM.message);
      handleCancel();
      fetchCustomersData();
    } catch (error) {
      console.error("Error updating Customer data:", error);
      setAlert({
        visible: true,
        message: "Error adding Customer data. Please try again.",
        type: "error",
      });
      console.log(alertM.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCustomer = async () => {
    if (!customerToDelete) return;
    setIsDeleteModalOpen(false);
    setLoading(true);
    try {
      await deleteUser(customerToDelete.id);
      handleCancel();
      setAlert({
        visible: true,
        message: "Customer deleted successfully!",
        type: "success",
      });
      console.log(alertM.message);
      fetchCustomersData();
    } catch (error) {
      console.error("Error deleting Customer:", error);
      setAlert({
        visible: true,
        message: "Error deleting Customer. Please try again.",
        type: "error",
      });
      console.log(alertM.message);
    } finally {
      setLoading(false);
    }
  };

   const handleCancel = () => {
    setFormData({
      id: 0,
      name: "",
      emailId: "",
      mobileNo: "",
      otp: "",
      password: "",
      roleId: 0,
      activeStatus: true,
    });
    setIsModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setCustomerToDelete(null);
    setErrors({
      name: "",
      emailId: "",
      mobileNo: "",
      otp: "",
      password: "",
      roleId: "",
      activeStatus: "",
    });
  };

  const handleDeleteIconClick = (customer) => {
    setCustomerToDelete(customer);
    setIsDeleteModalOpen(true);
  };

  const handleViewOrder = (id) => {
    navigate(`/main/CustomerDetails/${id}`);
  };
  

  
  const pageCount = Math.ceil(filteredCustomers.length / customersPerPage);

  const getCurrentPageBlocks = () => {
    const startIndex = currentPage * customersPerPage;
    const endIndex = startIndex + customersPerPage;
    return filteredCustomers.slice(startIndex, endIndex);
  };

  return (
    <div className="mainpage">
      
      {loading && <Loading />}
      {!loading && (
        <div className="mainpage-container box-shadow">
          <div className="container-head p-15">
            <h2>Customers Data</h2>
            {/* <div className="btns">
              <span className="add-btn" onClick={toggleModal}>
                <IoIosAddCircleOutline />
                <p>Add Customer</p>
              </span>
            </div> */}
          </div>
          <div className="table-filters">
            <div className="search-filter">
              <label htmlFor="searchName">
                <FaSearch />
              </label>
              <input
                type="text"
                id="searchName"
                placeholder="Search Customer Names"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          <div className="houseState-content" style={{ overflowX: "auto" }}>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th onClick={handleSortByName} style={{ cursor: "pointer" }}>
                      Customer Name{" "}
                      {sortAscending ? <RiSortAlphabetAsc /> : <RiSortAlphabetDesc />}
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
                          <p className={item.activeStatus ? "active" : "inactive"}>
                            {item.activeStatus ? "Active" : "Inactive"}
                          </p>
                        </td>
                        <td className="text-center">
                          <FaEdit onClick={() => handleEditCustomer(item.id)} />{" "}
                          <FaRegTrashAlt onClick={() => handleDeleteIconClick(item)} />
                          <MdOutlineRemoveRedEye
                              title="view"
                              style={{ cursor: "pointer", fontSize: "20px" }}
                              onClick={() => {
                              console.log("Cutomer Object:", item);
                              handleViewOrder(item.id);
                            }}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center">
                        No Customers found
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

      {/* Add Employee Modal */}
      {isModalOpen && (
        <div className="content-management">
          <div className="slide">
            <div className="slide-container">
              <div className="slide-content">

                <div className="slide-content-head">
                  <h3>Add Customer Details</h3>
                  <span className="close-icon" onClick={toggleModal}>
                    <ImCross />
                  </span>
                </div>

                <div className="slide-content-details">
                  <form className="form" onSubmit={handleAddCustomer}>
                    <div className="form-inputs">
                      <div className={`input-box input-box50 ${errors.name ? "error" : ""}`}>
                        <label htmlFor="name">Customer Name <span className="error">*</span> </label>
                        <input
                          type="text"
                          name="name"
                          maxLength={40}
                          value={formData.name}
                          onChange={handleInputChange}
                          className={errors.name ? "input-error" : ""}
                        />
                        {/* <div className="text-error">
                          {errors.name ? errors.name : ""}
                        </div> */}
                      </div>

                      <div className={`input-box input-box50 ${errors.emailId ? "error" : ""}`}>
                        <label htmlFor="emailId">Email <span className="error">*</span> </label>
                        <input
                          type="text"
                          name="emailId"
                          maxLength={40}
                          value={formData.emailId}
                          onChange={handleInputChange}
                          className={errors.emailId ? "input-error" : ""}
                        />
                       {/* <div className="text-error">
                          {errors.emailId ? errors.emailId : ""}
                        </div> */}
                      </div>

                      <div className={`input-box input-box50 ${errors.mobileNo ? "error" : ""}`}>
                        <label htmlFor="mobileNo">Mobile No <span className="error">*</span> </label>
                        <input
                          type="number"
                          name="mobileNo"
                          maxLength={10}
                          value={formData.mobileNo}
                          onChange={handleInputChange}
                          className={errors.mobileNo ? "input-error" : ""}
                        />
                         {/* <div className="text-error">
                          {errors.mobileNo ? errors.mobileNo : ""}
                        </div> */}
                      </div>

                      <div className={`input-box input-box50 ${errors.roleId ? "error" : ""}`}>
                      <label htmlFor="roleId">Role <span className="error">*</span> </label>
                      <select
                        id="roleId"
                        name="roleId"
                        value={formData.roleId}
                        onChange={handleInputChange}
                        className={errors.roleId ? "input-error" : ""}
                      >
                        <option value="">Select Role</option>
                        {rolesData.map((role) => (
                          <option key={role.id} value={role.id}>
                            {role.roleName}
                          </option>
                        ))}
                      </select>
                       {/* <div className="text-error">
                        {errors.roleId ? errors.roleId : ""}
                      </div> */}
                    </div>

                      <div className={`input-box input-box50 ${errors.otp ? "error" : ""}`}>
                        <label htmlFor="otp">OTP <span className="error">*</span> </label>
                        <input
                          type="text"
                          name="otp"
                          maxLength={10}
                          value={formData.otp}
                          onChange={handleInputChange}
                          className={errors.otp ? "input-error" : ""}
                        />
                         {/* <div className="text-error">
                          {errors.otp ? errors.otp : ""}
                        </div> */}
                      </div>

                      <div className={`input-box input-box50 ${errors.password ? "error" : ""}`}>
                        <label htmlFor="password">Password <span className="error">*</span> </label>
                        <input
                          type="text"
                          name="password"
                          maxLength={20}
                          value={formData.password}
                          onChange={handleInputChange}
                          className={errors.password ? "input-error" : ""}
                        />
                        {/* <div className="text-error">
                          {errors.password ? errors.password : ""}
                        </div> */}
                      </div>

                      <div className="input-box">
                        <label htmlFor="activeStatus">Active Status: <span className="error">*</span> </label>
                        <div className="custom-radio-group">
                          <label className="custom-radio-label">
                            <input
                              type="radio"
                              name="activeStatus"
                              value="true"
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
                              value="false"
                              checked={formData.activeStatus === false}
                              onChange={handleInputChange}
                              className="custom-radio-input"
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
                      <div className="btn-container">
                        <div className="form-btns">
                          <div className="btn-cancel" onClick={toggleModal}>
                            Cancel
                          </div>
                          <button className="btn" type="submit">
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal (similar changes) */}
      {isEditModalOpen && (
        <div className="content-management">
          <div className="slide">
            <div className="slide-container">
              <div className="slide-content">

                <div className="slide-content-head">
                  <h3>Edit Customer Details</h3>
                  <span className="close-icon" onClick={toggleEditModal}>
                    <ImCross />
                  </span>
                </div>

                <div className="slide-content-details">
                  <form className="form" onSubmit={handleSaveEditCustomer}>
                    <div className="form-inputs">
                      <div className={`input-box input-box50 ${errors.name ? "error" : ""}`}>
                        <label htmlFor="name">Customer Name <span className="error">*</span> </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          maxLength={40}
                          value={formData.name}
                          onChange={handleInputChange}
                          className={errors.name ? "input-error" : ""}
                        />
                      </div>

                      <div className={`input-box input-box50 ${errors.emailId ? "error" : ""}`}>
                        <label htmlFor="emailId">Email <span className="error">*</span> </label>
                        <input
                          type="text"
                          id="emailId"
                          name="emailId"
                          maxLength={40}
                          value={formData.emailId}
                          onChange={handleInputChange}
                          className={errors.emailId ? "input-error" : ""}
                        />
                      </div>

                      <div className={`input-box input-box50 ${errors.mobileNo ? "error" : ""}`}>
                        <label htmlFor="mobileNo">Mobile Number <span className="error">*</span> </label>
                        <input
                          type="text"
                          id="mobileNo"
                          name="mobileNo"
                          maxLength={10}
                          value={formData.mobileNo}
                          onChange={handleInputChange}
                          className={errors.mobileNo ? "input-error" : ""}
                        />
                      </div>

                      {/* <div className={`input-box input-box50 ${errors.roleId ? "error" : ""}`}>
                        <label htmlFor="roleId">Role <span className="error">*</span> </label>
                        <select
                          id="roleId"
                          name="roleId"
                          value={formData.roleId}
                          onChange={handleInputChange}
                          className={errors.roleId ? "input-error" : ""}
                        >
                          <option value="">Select Role</option>
                          {rolesData.map((role) => (
                            <option key={role.id} value={role.id}>
                              {role.roleName}
                            </option>
                          ))}
                        </select>
                        <div style={{ color: "red" }}>
                          {errors.roleId ? errors.roleId : ""}
                        </div>
                      </div> */}


                      <div className={`input-box input-box50 ${errors.otp ? "error" : ""}`}>
                        <label htmlFor="otp">OTP <span className="error">*</span> </label>
                        <input
                          type="text"
                          id="otp"
                          name="otp"
                          maxLength={10}
                          value={formData.otp}
                          onChange={handleInputChange}
                          className={errors.otp ? "input-error" : ""}
                        />
                      </div>

                      <div className={`input-box input-box50 ${errors.password ? "error" : ""}`}>
                        <label htmlFor="password">Password <span className="error">*</span> </label>
                        <input
                          type="text"
                          id="password"
                          name="password"
                          maxLength={20}
                          value={formData.password}
                          onChange={handleInputChange}
                          className={errors.password ? "input-error" : ""}
                        />
                      </div>

                      <div className="input-box">
                        <label htmlFor="activeStatus">Active Status: <span className="error">*</span> </label>
                        <div className="custom-radio-group">
                          <label className="custom-radio-label">
                            <input
                              type="radio"
                              name="activeStatus"
                              value="true"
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
                              value="false"
                              checked={formData.activeStatus === false}
                              onChange={handleInputChange}
                              className="custom-radio-input"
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
                      <div className="btn-container">
                        <div className="form-btns">
                          <div className="btn-cancel" onClick={toggleEditModal}>
                            Cancel
                          </div>
                          <button className="btn" type="submit">
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>

              </div>
            </div>
          </div>
      </div>
      )}


      {isDeleteModalOpen && (
         <div className="screen">
         <div className="screen-container delete-popup">
           <div className="add-form-head">
             <h3>Confirm Deletion</h3>
             <span className="close-icon" onClick={toggleDeleteModal}>
               <ImCross />
             </span>
           </div>
           <div className="close-form">
             <h2>Are you sure you want to delete?</h2>
             <p>This action is permanent and cannot be undone.</p>
             <div className="btn-container">
               <div className="addforbtns">
                 <button className="delete btn" onClick={handleDeleteCustomer}>
                   Yes, Delete
                 </button>
                 <button className="btn-cancel" onClick={toggleDeleteModal}>
                   No, Cancel
                 </button>
               </div>
             </div>
           </div>
         </div>
       </div>

      )}
    </div>
  );
};

export default Customers;
