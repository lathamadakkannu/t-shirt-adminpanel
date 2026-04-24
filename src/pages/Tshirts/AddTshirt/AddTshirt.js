import React from 'react'

const AddTshirt = () => {
  return (
    <div>
    
      
    </div>
  )
}

export default AddTshirt
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const AddTshirtPage = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     fit: "",
//     description: "",
//     deliveryOptions: "",
//     details: "",
//     images: [],
//     colorSelections: [], // Array of selected color IDs
//     sizeSelections: [],  // Array of selected sizes { id, name, sizeValue }
//     activeStatus: true,
//   });

//   const [colors, setColors] = useState([]); // Active colors from API
//   const [sizes, setSizes] = useState([]);   // Active sizes from API
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState(false);

//   // Fetch colors and sizes on component mount
//   useEffect(() => {
//     const fetchColorsAndSizes = async () => {
//       try {
//         // Fetch active colors
//         const colorResponse = await axios.get("https://kustomteeservice.azurewebsites.net/api/Colors");
//         const activeColors = colorResponse.data.filter((color) => color.activeStatus);
//         setColors(activeColors);

//         // Fetch active sizes
//         const sizeResponse = await axios.get("https://kustomteeservice.azurewebsites.net/api/Sizes");
//         const activeSizes = sizeResponse.data.filter((size) => size.activeStatus);
//         setSizes(activeSizes);
//       } catch (err) {
//         console.error("Error fetching data:", err);
//       }
//     };

//     fetchColorsAndSizes();
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleColorSelection = (colorId) => {
//     setFormData((prev) => ({
//       ...prev,
//       colorSelections: prev.colorSelections.includes(colorId)
//         ? prev.colorSelections.filter((id) => id !== colorId) // Unselect if already selected
//         : [...prev.colorSelections, colorId], // Select color
//     }));
//   };

//   const handleSizeSelection = (size) => {
//     setFormData((prev) => ({
//       ...prev,
//       sizeSelections: prev.sizeSelections.some((s) => s.id === size.id)
//         ? prev.sizeSelections.filter((s) => s.id !== size.id) // Remove if already selected
//         : [...prev.sizeSelections, size], // Add size
//     }));
//   };

//   const handleAddTshirt = async () => {
//     setLoading(true);
//     setError("");
//     setSuccess(false);

//     try {
//       // Add T-shirt details
//       const tshirtResponse = await axios.post("/api/Tshirts", {
//         name: formData.name,
//         fit: formData.fit,
//         description: formData.description,
//         deliveryOptions: formData.deliveryOptions,
//         details: formData.details,
//         activeStatus: formData.activeStatus,
//       });

//       const tshirtId = tshirtResponse.data.id;

//       // Add colors
//       for (const colorId of formData.colorSelections) {
//         await axios.post("/api/TshirtColors", {
//           tshirtId,
//           colorId,
//           activeStatus: true,
//         });
//       }

//       // Add sizes
//       for (const size of formData.sizeSelections) {
//         await axios.post("/api/TshirtColorSizes", {
//           tshirtId,
//           sizeId: size.id,
//           activeStatus: true,
//         });
//       }

//       setSuccess(true);
//     } catch (err) {
//       setError("Failed to add T-shirt.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <h1>Add T-shirt</h1>
//       <form>
//         <input
//           type="text"
//           name="name"
//           placeholder="T-shirt Name"
//           value={formData.name}
//           onChange={handleInputChange}
//         />
//         <input
//           type="text"
//           name="fit"
//           placeholder="Fit"
//           value={formData.fit}
//           onChange={handleInputChange}
//         />
//         <textarea
//           name="description"
//           placeholder="Description"
//           value={formData.description}
//           onChange={handleInputChange}
//         />
//         <input
//           type="text"
//           name="deliveryOptions"
//           placeholder="Delivery Options"
//           value={formData.deliveryOptions}
//           onChange={handleInputChange}
//         />
//         <textarea
//           name="details"
//           placeholder="Details"
//           value={formData.details}
//           onChange={handleInputChange}
//         />

//         <h3>Select Colors</h3>
//         {colors.map((color) => (
//           <label key={color.id}>
//             <input
//               type="checkbox"
//               checked={formData.colorSelections.includes(color.id)}
//               onChange={() => handleColorSelection(color.id)}
//             />
//             {color.name}
//           </label>
//         ))}

//         <h3>Available Sizes</h3>
//         {sizes.map((size) => (
//           <label key={size.id}>
//             <input
//               type="checkbox"
//               checked={formData.sizeSelections.some((s) => s.id === size.id)}
//               onChange={() => handleSizeSelection(size)}
//             />
//             {size.name} (Value: {size.sizeValue})
//           </label>
//         ))}

//         <button type="button" onClick={handleAddTshirt} disabled={loading}>
//           {loading ? "Adding..." : "Add T-shirt"}
//         </button>
//       </form>
//       {success && <p style={{ color: "green" }}>T-shirt added successfully!</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}
//     </div>
//   );
// };

// export default AddTshirtPage;
