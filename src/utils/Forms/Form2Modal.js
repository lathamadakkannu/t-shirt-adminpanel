import React from "react";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { ImCross } from "react-icons/im";

import { getAllRoles } from "../../services/api";

const Form2Modal = ({
  title,
  name,
  defaultValues,
  setCurrentItem,
  onSubmitHandler,
  onClose,
  isEdit,
  isDelete,
}) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm({
    defaultValues,
  });

  const [rolesData, setRolesData] = useState([]);
  const [loading, setLoading] = useState(false);


  const fetchRolesData = async () => {
    setLoading(true);
    try {
      const response = await getAllRoles();
        console.log("Fetched roles data:", response.data);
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


  const [activeStatus, setActiveStatus] = useState(
    defaultValues?.activeStatus ?? true
  );


useEffect(() => {
  fetchRolesData();
}, []);

useEffect(() => {
  if (rolesData.length > 0 && defaultValues) {
    reset({
      ...defaultValues,
      activeStatus: defaultValues.activeStatus ?? true,
    });
  }
}, [rolesData, defaultValues, reset]);




  const onSubmit = (data) => {
    if (isDelete) {
      if (onSubmitHandler) {
        // Handle delete action
        onSubmitHandler({ id: defaultValues?.id || 0 });
      }
      return;
    }

    // Regular submit
    const formData = {
      id: defaultValues?.id || 0,
      name: data.name || "",
      roleId: data.roleId || "",
      emailId: data.emailId || "",
      mobileNo: data.mobileNo || "",
      otp: data.otp || "",
      password: data.password || "",
      activeStatus,
    };

    setCurrentItem(formData);
    if (onSubmitHandler) {
      onSubmitHandler(formData);
    }
  };


const handleActiveStatusChange = (e) => {
  const value = e.target.value === "true"; 
  setActiveStatus(value);

  const currentData = getValues();
  reset({ ...currentData, activeStatus: value }); 
};


const handleFormSubmit = (e) => {
  e.preventDefault();  
  handleSubmit(onSubmit)(); 
};


  const validateMobileNumber = (value) => {
    const indiaRegex = /^(\+91)?[6-9]\d{9}$/; 
    const usaRegex = /^(\+1)?\d{10}$/;

    if (indiaRegex.test(value) || usaRegex.test(value)) {
      return true;
    }
    return "Enter a valid Indian or USA mobile number";
  };

  const validateOtp = (value) => {
    const otpRegex = /^(?:[1-9]\d{3}|[1-9]\d{5})$/;
    if (!otpRegex.test(value)) {
      return "OTP must be a positive 4 or 6 digit number";
    }
    return true;
  };

  

  return (
    <div className="mainpage">
      <div className="slide">
        <div className="slide-container">
          <div className="slide-content">
          {!isDelete && (
            <div className="slide-content-head">
              <h3>{title}</h3>
              <span className="close-icon" onClick={onClose}>
                <ImCross />
              </span>
            </div>
          )}

            {!isDelete && (
              <div className="slide-content-details">
                <form className="form" onSubmit={handleSubmit(onSubmit)}>
                  <div className="form-inputs">

                  <div className={`input-box ${errors.name ? "input-error" : ""}`}>
                      <label htmlFor="name">Name <span className="error">*</span> </label>
                        <input
                          type="text"
                          {...register("name", {
                            required: "Name is required",
                            maxLength: {
                              value: 40,
                              message: "Max length is 40 characters",
                            },
                          })}
                          className={errors.name ? "input-error" : ""}
                          maxLength={40}
                        />
                      {/* {errors.name && (
                      <span className="error-message">{errors.name.message}</span>
                      )} */}
                    </div>

                   
                     <div className={`input-box ${errors.roleId ? "input-error" : ""}`}>
                      <label htmlFor="roleId">Role  <span className="error">*</span> </label>
                      <select
                        id="roleId"
                        {...register("roleId", {
                          required: "RoleId is required",
                        })}
                        className={errors.roleId ? "input-error" : ""}
                        //value={getValues("roleId") || ""}
                      >
                        <option value="">Select Role</option>
                        {rolesData.map((role) => (
                          <option key={role.id} value={String(role.id)}>
                            {role.roleName}
                          </option>

                        ))}
                      </select>

                      {/* {errors.roleId && (
                        <span className="error-message">{errors.roleId.message}</span>
                      )} */}
                    </div>

                     <div className={`input-box ${errors.emailId ? "input-error" : ""}`}>
                      <label htmlFor="emailId">Email <span className="error">*</span> </label>
                        <input
                          type="text"
                          {...register("emailId", {
                            required: "Email is required",
                            pattern: {
                              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                              message: "Enter a valid email address",
                            },
                          })}
                          className={errors.emailId ? "input-error" : ""}
                          maxLength={40}
                        />
                        {/* {errors.emailId && (
                          <span className="error-message">{errors.emailId.message}</span>
                        )} */}
                    </div>

                     <div className={`input-box ${errors.mobileNo ? "input-error" : ""}`}>
                      <label htmlFor="mobileNo">Mobile Number <span className="error">*</span> </label>
                        <input
                          type="number"
                          {...register("mobileNo", {
                            required: "Mobile number is required",
                            validate: validateMobileNumber,
                          })}
                          className={errors.mobileNo ? "input-error" : ""}
                          
                        />
                        {/* {errors.mobileNo && (
                          <span className="error-message">{errors.mobileNo.message}</span>
                        )} */}
                    </div>

                    <div className={`input-box ${errors.otp ? "input-error" : ""}`}>
                      <label htmlFor="otp">OTP <span className="error">*</span> </label>
                        <input
                          type="number"
                          {...register("otp", {
                            required: "OTP is required",
                            validate: validateOtp,
                          })}
                          className={errors.otp ? "input-error" : ""}
                          maxLength={10}
                        />
                        {/* {errors.otp && (
                          <span className="error-message">{errors.otp.message}</span>
                        )} */}
                    </div>

                    <div className={`input-box ${errors.password ? "input-error" : ""}`}>
                      <label htmlFor="password">Password <span className="error">*</span> </label>
                        <input
                          type="text"
                          {...register("password", {
                            required: "Password is required",
                            minLength: {
                              value: 6,
                              message: "Password must be at least 6 characters or numbers",
                            },
                          })}
                          className={errors.password ? "input-error" : ""}
                          maxLength={20}
                        />

                        {/* {errors.password && (
                          <span className="error-message">{errors.password.message}</span>
                        )} */}
                    </div>

                    <div className="input-box">
                    <label htmlFor="activeStatus">Active Status: <span className="error">*</span> </label>
                      <div className="custom-radio-group">
                        <label className="custom-radio-label">
                          <input
                            id="activeStatus"
                            type="radio"
                            value="true"
                            {...register("activeStatus", {
                              required: "Status is required",
                            })}
                            //checked={defaultValues?.activeStatus === true}
                            checked={activeStatus === true}
                            onChange={handleActiveStatusChange}
                          />
                          Active
                        </label>
                        <label className="custom-radio-label">
                          <input
                            id="activeStatus"
                            type="radio"
                            value="false"
                            {...register("activeStatus", {
                              required: "Status is required",
                            })}
                            //checked={defaultValues?.activeStatus === false}
                            checked={activeStatus === false}
                            onChange={handleActiveStatusChange}
                          />
                          Inactive
                        </label>
                      </div>
                      {/* {errors.activeStatus && (
                        <span className="error-message">
                          {errors.activeStatus.message}
                        </span>
                      )} */}
                
                  </div>

                </div>
                   
                
                      

                  <div className="form-btns-container">
                    <div className="form-btns">
                      <button type="button" className="btn-cancel" onClick={onClose}>
                        Cancel
                      </button>
                      <button type="submit" className="btn">
                        Save
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}
        
            {isDelete && (
              <div className="screen">
                <div className="screen-container delete-popup">

                  <div className="add-form-head">
                    <h3>Confirm Deletion</h3>
                    <span className="close-icon" onClick={onClose}>
                      <ImCross />
                    </span>
                  </div>

                  <div className="close-form">
                    <h2>Are you sure you want to delete?</h2>
                    <p>This action is permanent and cannot be undone.</p>
                    <div className="btn-container">
                      <div className="addforbtns">
                        <button className="delete btn"  onClick={() => onSubmit(defaultValues)}>
                          Yes, Delete
                        </button>
                        <button className="btn-cancel" onClick={onClose}>
                          No, Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                  
                </div>
               </div>
            )}
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Form2Modal;
