// PrintingPriceRanges.js

import React, { useEffect, useState } from "react";
import axios from "axios";
import { IoIosAddCircleOutline } from "react-icons/io";
import { IoIosClose } from "react-icons/io";
import { FiEdit } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
const API_URL = "http://103.146.234.88:3001/api/PrintingPriceRanges";

const PrintingPriceRanges = () => {
  const [showForm, setShowForm] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  
  const [ranges, setRanges] = useState([]);
  const [form, setForm] = useState({
    minQty: "",
    maxQty: "",
    front: "",
    back: "",
    left: "",
    right: "",
    leftChest: "",
  });
  const [editId, setEditId] = useState(null);

  const fetchRanges = async () => {
    const res = await axios.get(API_URL);
    setRanges(res.data);
  };

  useEffect(() => {
    fetchRanges();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    // Simple field validation
    const requiredFields = ["minQty", "maxQty", "front", "back", "left", "right", "leftChest"];
    const missing = requiredFields.filter((key) => !form[key] && form[key] !== 0);
    if (missing.length > 0) {
      alert(`Please fill: ${missing.join(", ")}`);
      return;
    }
  
    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, form);
        alert("Updated successfully!");
      } else {
        await axios.post(API_URL, form);
        alert("Added successfully!");
      }
      setForm({
        minQty: "",
        maxQty: "",
        front: "",
        back: "",
        left: "",
        right: "",
        leftChest: "",
      });
      setEditId(null);
      fetchRanges();
      setShowForm(false);
    } catch (error) {
      const message =
        error.response?.data?.message || "Something went wrong. Please check the values.";
      alert(`Error: ${message}`);
      console.error("Submit error:", error);
    }
  };
  

  const handleEdit = (range) => {
    setForm({
      minQty: range.minQty,
      maxQty: range.maxQty,
      front: range.front,
      back: range.back,
      left: range.left,
      right: range.right,
      leftChest: range.leftChest,
    });
    setEditId(range.id);
    setShowForm(true); // show the form in edit mode
  };

  const handleAdd = () => {
    setEditId(null); // Ensure you're not editing an existing entry
    setForm({
      minQty: "",
      maxQty: "",
      front: "",
      back: "",
      left: "",
      right: "",
      leftChest: "",
    });
    setShowForm(true); // Show the form
  };

 
  const handleDeleteConfirmed = async () => {
    if (deleteId) {
      await axios.delete(`${API_URL}/${deleteId}`);
      fetchRanges();
      setIsDelete(false);
      setDeleteId(null);
    }
  };
  
  const handleCancel = () => {
    setShowForm(false);
    setEditId(null);
    setForm({
      minQty: "",
      maxQty: "",
      front: "",
      back: "",
      left: "",
      right: "",
      leftChest: "",
    });
  };
  const labelMap = {
    minQty: "Minimum Quantity",
    maxQty: "Maximum Quantity",
    front: "Front Print Cost",
    back: "Back Print Cost",
    left: "Left Print Cost",
    right: "Right Print Cost",
    leftChest: "Left Chest Print Cost",
  };
  const confirmDelete = (id) => {
    setDeleteId(id);
    setIsDelete(true);
  };
  const handleDeleteCancel = () => {
    setIsDelete(false);
    setDeleteId(null);
  };
  
  return (
    <div className="printing-price-ranges">
      <div className="printing-price-ranges box-shadow">
        <div className="container-head p-15">
          <h2>Printing Price Ranges</h2>
          <div className="btns">
            <span className="add-btn" onClick={handleAdd}>
              <IoIosAddCircleOutline />
              <p>Add Printing Price Range</p>
            </span>
          </div>
        </div>
        <div className="table-container ">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Min</th>
                <th>Max</th>
                <th>Front</th>
                <th>Back</th>
                <th>Left</th>
                <th>Right</th>
                <th>LeftChest</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {ranges.map((range) => (
                <tr key={range.id}>
                  <td  className="text-right">{range.minQty}</td>
                  <td  className="text-right">{range.maxQty}</td>
                  <td className="text-right">{range.front}</td>
                  <td className="text-right">{range.back}</td>
                  <td className="text-right">{range.left}</td>
                  <td className="text-right">{range.right}</td>
                  <td className="text-right">{range.leftChest}</td>
                  <td className="icons" style={{ textAlign: "center" }}>
                  <FiEdit  onClick={() => handleEdit(range)}/>
                  <MdDeleteOutline onClick={() => confirmDelete(range.id)} />

                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {showForm && (
        <div className="screen">
          <div className="screen-container">
            <div className="add-form-head ">
              <h3> {editId ? "Edit" : "Add"}</h3>
              <IoIosClose  onClick={handleCancel}/>
            </div>
            <form onSubmit={handleSubmit} className="add-forms">
            {Object.keys(form).map((key) => (
              <div className="add-form w-50" key={key}>
                <label>{labelMap[key] || key}</label>
                <input
                  name={key}
                  value={form[key]}
                  onChange={handleChange}
                  placeholder={labelMap[key] || key}
                  type="number"
                  step="any"
                />
              </div>
            ))}

              <div className="btn-container">
                <div className="addforbtns">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="btn-cancel"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn">
                    {editId ? "Update" : "Add"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {isDelete && (
        <div className="screen">
          <div className="screen-container delete-popup">
            <div className="add-form-head">
              <h3>Confirm Deletion</h3>
              <IoIosClose onClick={handleDeleteCancel} />
            </div>
            <div className="close-form">
              <h2>Are you sure you want to delete?</h2>
              <p>This action is permanent and cannot be undone.</p>
              <div className="btn-container">
                <div className="addforbtns">
                  <button className="delete btn" onClick={handleDeleteConfirmed}>
                    Yes, Delete
                  </button>
                  <button className="btn-cancel" onClick={handleDeleteCancel}>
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

export default PrintingPriceRanges;
