import React from "react";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { ImCross } from "react-icons/im";

const Form1Modal = ({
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
  } = useForm({
    defaultValues,
  });

  const [activeStatus, setActiveStatus] = useState(
    defaultValues?.activeStatus ?? true
  );

  useEffect(() => {
    reset(defaultValues); // Reset form with new default values when currentRole changes
  }, [defaultValues, reset]);

  const handleActiveStatusChange = (e) => {
    setActiveStatus(e.target.value === "true");
  };

  const onSubmit = (data) => {
    const formData = {
      id: defaultValues?.id || 0, // Use ID from defaultValues
      name: data.name || "",
      activeStatus,
      //activeStatus: data.activeStatus === "true" || true,
    };
    console.log("Modal formData Data:", formData);

    setCurrentItem(formData);
    onSubmitHandler(formData);
  };

  return (
    <div className="screen">
      <div className="screen-container">
        <div className="add-form-head">
          <h3>{title}</h3>
          <span className="close-icon" onClick={onClose}>
            <ImCross />
          </span>
        </div>
        <form className="add-forms" onSubmit={handleSubmit(onSubmit)}>
          {!isDelete && (
            <div className="add-form">
              <label htmlFor="name">{name}</label>
              <input
                id="name"
                {...register("name", {
                  required: `${name} is required`,
                  maxLength: {
                    value: 50,
                    message: "Max length is 50 characters",
                  },
                })}
                className={errors.name ? "input-error" : ""}
              />
              {errors.name && (
                <span className="error-message">{errors.name.message}</span>
              )}
            </div>
          )}
          {isEdit && !isDelete && (
            <div className="add-form">
              <label htmlFor="activeStatus">Active Status:</label>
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
              {errors.activeStatus && (
                <span className="error-message">
                  {errors.activeStatus.message}
                </span>
              )}
            </div>
          )}
          {!isDelete && (
            <div className="btn-container">
              <div className="addforbtns">

                <button type="button" className="btn-cancel" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn">
                  Save
                </button>
              </div>

            </div>
          )}
          {isDelete && (
            <div className="delete-popup">
              <h2>Are you sure you want to delete?</h2>
              <p>This action is permanent and cannot be undone.</p>

              <button type="submit" className="delete btn">
                Yes, Delete
              </button>
              <button className="btn-cancel" onClick={onClose}>
                No, Cancel
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Form1Modal;
