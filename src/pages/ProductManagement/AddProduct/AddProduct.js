import React from "react";
//import { useDispatch } from "react-redux";
//import { useHistory } from "react-router-dom";
import { useNavigate } from "react-router-dom";
//import { useLocation } from "react-router-dom";

const AddProduct = () => {
  //const dispatch = useDispatch();
  //const history = useHistory();
  const navigate = useNavigate();
  const handleMoveAddProduct = () => {
    navigate("/ProductManagement");
    //history.push("/ProductManagement");
  };
  
  return (
    <div className="addProduct">
      <div className="addProduct-container box-shadow">
        <div className="addProduct-head p-15">
          <h1>Add Product</h1>
        </div>
        <div className="addProduct-content">
          <div className="add-forms">
            <div className="add-form ">
              <label htmlFor="">Add Serial Number</label>
              <input type="text" />
            </div>

            <div className="add-form">
              <label htmlFor="order-id">Order ID</label>
              <select id="order-id" name="orderId">
                <option value="" disabled selected>
                  Select Order ID
                </option>
                <option value="order1">Order 1</option>
                <option value="order2">Order 2</option>
                <option value="order3">Order 3</option>
              </select>
            </div>

            <div className="add-form ">
              <label htmlFor="">Category</label>
              <input type="text" />
            </div>

            <div className="add-form ">
              <label htmlFor="">Product Name</label>
              <input type="text" />
            </div>
          </div>

          <div className="btn-container">
            <div className="addforbtns">
              <button className="btn-cancel" onClick={handleMoveAddProduct}>
                Cancel
              </button>
              <button className="btn">Sumbit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
