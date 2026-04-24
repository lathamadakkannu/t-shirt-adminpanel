import axios from "axios";

export const API_URL = process.env.REACT_APP_API_URL;

export const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const multipartApi = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

// Error handler
const handleApiError = (error) => {
  if (error.response) {
    console.error("API Response Error:", error);
    return { error: error };
  } else if (error.request) {
    console.error("API Request Error:", error.request);
    return { error: "No response from server. Please try again later." };
  } else {
    console.error("Error:", error.message);
    return { error: error.message };
  }
};

// Brands
export const getAllBrands = async () => {
  try {
    const response = await api.get("/Brands");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createBrands = async (data) => {
  try {
    console.log("Data being sent to API:", JSON.stringify(data));
    const response = await api.post("/Brands", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchBrandById = async (id) => {
  try {
    const response = await api.get(`/Brands/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateBrand = async (id, data) => {
  try {
    const response = await api.put(`/Brands/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteBrand = async (id) => {
  try {
    const response = await api.delete(`/Brands/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Employees

export const getAllEmployees = async () => {
  try {
    const response = await api.get("/Employees");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createEmployee = async (data) => {
  try {
    const response = await api.post("/Employees", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchEmployeeById = async (id) => {
  try {
    const response = await api.get(`/Employees/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateEmployee = async (id, data) => {
  try {
    const response = await api.put(`/Employees/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteEmployee = async (id) => {
  try {
    const response = await api.delete(`/Employees/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Roles

export const getAllRoles = async () => {
  try {
    const response = await api.get("/Roles");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


export const createRole = async (data) => {
  try {
    const response = await api.post("/Roles", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchRoleById = async (id) => {
  try {
    const response = await api.get(`/Roles/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateRole = async (id, data) => {
  try {
    const response = await api.put(`/Roles/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteRole = async (id) => {
  try {
    const response = await api.delete(`/Roles/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Customers

export const getAllCustomers = async () => {
  try {
    const response = await api.get("/Customers");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createCustomer = async (data) => {
  try {
    const response = await api.post("/Customers", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchCustomerById = async (id) => {
  try {
    const response = await api.get(`/Customers/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateCustomer = async (id, data) => {
  try {
    const response = await api.put(`/Customers/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteCustomer = async (id) => {
  try {
    const response = await api.delete(`/Customers/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Address Types

export const getAllAddressTypes = async () => {
  try {
    const response = await api.get("/AddressTypes");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createAddressType = async (data) => {
  try {
    const response = await api.post("/AddressTypes", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchAddressTypeById = async (id) => {
  try {
    const response = await api.get(`/AddressTypes/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateAddressType = async (id, data) => {
  try {
    const response = await api.put(`/AddressTypes/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteAddressType = async (id) => {
  try {
    const response = await api.delete(`/AddressTypes/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Countries

export const getAllCountries = async () => {
  try {
    const response = await api.get("/Countries");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createCountry = async (data) => {
  try {
    const response = await api.post("/Countries", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchCountryById = async (id) => {
  try {
    const response = await api.get(`/Countries/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateCountry = async (id, data) => {
  try {
    const response = await api.put(`/Countries/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteCountry = async (id) => {
  try {
    const response = await api.delete(`/Countries/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Product Features

export const getAllProductFeatures = async () => {
  try {
    const response = await api.get("/ProductFeatures");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createProductFeatures = async (data) => {
  try {
    const response = await api.post("/ProductFeatures", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchProductFeaturesById = async (id) => {
  try {
    const response = await api.get(`/ProductFeatures/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateProductFeatures = async (id, data) => {
  try {
    const response = await api.put(`/ProductFeatures/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteProductFeatures = async (id) => {
  try {
    const response = await api.delete(`/ProductFeatures/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Colors

export const getAllColors = async () => {
  try {
    const response = await api.get("/Colors");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createColor = async (data) => {
  try {
    const response = await api.post("/Colors", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchColorById = async (id) => {
  try {
    const response = await api.get(`/Colors/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateColor = async (id, data) => {
  try {
    const response = await api.put(`/Colors/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteColor = async (id) => {
  try {
    const response = await api.delete(`/Colors/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Necklines

export const getAllNecklines = async () => {
  try {
    const response = await api.get("/Necklines");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createNeckline = async (data) => {
  try {
    const response = await api.post("/Necklines", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchNecklineById = async (id) => {
  try {
    const response = await api.get(`/Necklines/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateNeckline = async (id, data) => {
  try {
    const response = await api.put(`/Necklines/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteNeckline = async (id) => {
  try {
    const response = await api.delete(`/Necklines/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Fits

export const getAllFits = async () => {
  try {
    const response = await api.get("/Fits");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createFit = async (data) => {
  try {
    const response = await api.post("/Fits", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchFitById = async (id) => {
  try {
    const response = await api.get(`/Fits/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateFit = async (id, data) => {
  try {
    const response = await api.put(`/Fits/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteFit = async (id) => {
  try {
    const response = await api.delete(`/Fits/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Decorations

export const getAllDecorations = async () => {
  try {
    const response = await api.get("/Decorations");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createDecoration = async (data) => {
  try {
    const response = await api.post("/Decorations", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchDecorationById = async (id) => {
  try {
    const response = await api.get(`/Decorations/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateDecoration = async (id, data) => {
  try {
    const response = await api.put(`/Decorations/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteDecoration = async (id) => {
  try {
    const response = await api.delete(`/Decorations/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Materilas

export const getAllMaterials = async () => {
  try {
    const response = await api.get("/Materials");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createMaterial = async (data) => {
  try {
    const response = await api.post("/Materials", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchMaterialById = async (id) => {
  try {
    const response = await api.get(`/Materials/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateMaterial = async (id, data) => {
  try {
    const response = await api.put(`/Materials/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteMaterial = async (id) => {
  try {
    const response = await api.delete(`/Materials/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Sizes

export const getAllSizes = async () => {
  try {
    const response = await api.get("/Sizes");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createSize = async (data) => {
  try {
    const response = await api.post("/Sizes", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchSizeById = async (id) => {
  try {
    const response = await api.get(`/Sizes/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateSize = async (id, data) => {
  try {
    const response = await api.put(`/Sizes/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteSize = async (id) => {
  try {
    const response = await api.delete(`/Sizes/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getAllproductStyles = async () => {
  try {
    const response = await api.get("/Styles");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};
export const createproductStyle = async (data) => {
  try {
    const response = await api.post("/Styles", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Styles

export const getAllStyles = async () => {
  try {
    const response = await api.get("/Styles");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createStyle = async (data) => {
  try {
    const response = await api.post("/Styles", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchStyleById = async (id) => {
  try {
    const response = await api.get(`/Styles/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateStyle = async (id, data) => {
  try {
    const response = await api.put(`/Styles/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteStyle = async (id) => {
  try {
    const response = await api.delete(`/Styles/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};
export const updateproductStyle = async (id, data) => {
  try {
    const response = await api.put(`/Styles/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};
export const deleteproductStyle = async (id) => {
  try {
    const response = await api.delete(`/Styles/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};
//Types

export const getAllTypes = async () => {
  try {
    const response = await api.get("/Types");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createType = async (data) => {
  try {
    const response = await api.post("/Types", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchTypeById = async (id) => {
  try {
    const response = await api.get(`/Types/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateType = async (id, data) => {
  try {
    const response = await api.put(`/Types/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteType = async (id) => {
  try {
    const response = await api.delete(`/Types/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Tshirts

export const getAllTshirts = async () => {
  try {
    const response = await api.get("/Tshirts");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createTshirt = async (data) => {
  try {
    const response = await api.post("/Tshirts", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchTshirtById = async (id) => {
  try {
    const response = await api.get(`/Tshirts/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateTshirt = async (id, data) => {
  try {
    const response = await api.put(`/Tshirts/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteTshirt = async (id) => {
  try {
    const response = await api.delete(`/Tshirts/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Templates

export const getAllTemplates = async () => {
  try {
    const response = await api.get("/Templates");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


export const createTemplate = async (formData) => {
  try {
    const response = await multipartApi.post("/Templates", formData); 
    return response;
  } catch (error) {
    console.error("API Response Error:", error);
    throw error;
  }
};

export const fetchTemplateById = async (id) => {
  try {
    const response = await api.get(`/Templates/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateTemplate = async (id, data) => {
  try {
    const response = await multipartApi.put(`/Templates/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


export const deleteTemplate = async (id) => {
  try {
    const response = await api.delete(`/Templates/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Template Images

export const getAllTemplateImages = async () => {
  try {
    const response = await api.get("/TemplateImages");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createTemplateImage = async (data) => {
  try {
    const response = await api.post("/TemplateImages", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchTemplateImageById = async (id) => {
  try {
    const response = await api.get(`/TemplateImages/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateTemplateImage = async (id, data) => {
  try {
    const response = await api.put(`/TemplateImages/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteTemplateImage = async (id) => {
  try {
    const response = await api.delete(`/TemplateImages/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//TemplateGroups

export const getAllTemplateGroups = async () => {
  try {
    const response = await api.get("/TemplateGroups");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createTemplateGroup = async (formData) => {
  try {
    const response = await multipartApi.post("/TemplateGroups", formData);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchTemplateGroupById = async (id) => {
  try {
    const response = await api.get(`/TemplateGroups/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateTemplateGroup = async (id, data) => {
  try {
    const response = await multipartApi.put(`/TemplateGroups/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteTemplateGroup = async (id) => {
  try {
    const response = await api.delete(`/TemplateGroups/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//TemplateCategories

export const getAllTemplateCategories = async () => {
  try {
    const response = await api.get("/TemplateCategories");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createTemplateCategory = async (formData) => {
  try {
    const response = await multipartApi.post("/TemplateCategories", formData);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchTemplateCategoryById = async (id) => {
  try {
    const response = await api.get(`/TemplateCategories/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateTemplateCategory = async (id, data) => {
  try {
    const response = await multipartApi.put(`/TemplateCategories/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteTemplateCategory = async (id) => {
  try {
    const response = await api.delete(`/TemplateCategories/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

// Sliders API Service

export const getAllSliders = async () => {
  try {
    const response = await api.get("/Sliders");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createSlider = async (data) => {

  try {   
    const response = await api.post("/Sliders", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchSliderById = async (id) => {
  try {
    const response = await api.get(`/Sliders/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateSlider = async (id, data) => {
  try {
    const response = await api.put(`/Sliders/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteSlider = async (id) => {
  try {
    const response = await api.delete(`/Sliders/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

// Features API Service

export const getAllFeatures = async () => {
  try {
    const response = await api.get("/Features");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createFeature = async (data) => {
  try {
    const response = await api.post("/Features", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchFeatureById = async (id) => {
  try {
    const response = await api.get(`/Features/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateFeature = async (id, data) => {
  try {
    const response = await api.put(`/Features/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteFeature = async (id) => {
  try {
    const response = await api.delete(`/Features/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};
// HowItsWorks API Service

export const getAllHowItsWorks = async () => {
  try {
    const response = await api.get("/HowItsWorks");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createHowItsWork = async (data) => {
  try {
    const response = await api.post("/HowItsWorks", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchHowItsWorkById = async (id) => {
  try {
    const response = await api.get(`/HowItsWorks/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateHowItsWork = async (id, data) => {
  try {
    const response = await api.put(`/HowItsWorks/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteHowItsWork = async (id) => {
  try {
    const response = await api.delete(`/HowItsWorks/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//Home -Testimonies Section

export const getAllTestimonies = async () => {
  try {
    const response = await api.get("/Testimonies");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createTestimony = async (data) => {
  try {
    const response = await api.post("/Testimonies", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchTestimonyById = async (id) => {
  try {
    const response = await api.get(`/Testimonies/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateTestimony = async (id, data) => {
  try {
    const response = await api.put(`/Testimonies/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteTestimony = async (id) => {
  try {
    const response = await api.delete(`/Testimonies/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};



//About Us Tops
 
export const getAllAboutusTops = async () => {
  try {
    const response = await api.get("/AboutusTops");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createAboutusTop = async (data) => {
  try {
    const response = await api.post("/AboutusTops", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchAboutusTopById = async (id) => {
  try {
    const response = await api.get(`/AboutusTops/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateAboutusTop = async (id, data) => {
  try {
    const response = await api.put(`/AboutusTops/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteAboutusTop = async (id) => {
  try {
    const response = await api.delete(`/AboutusTops/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};



//About Us Two

export const getAllAboutUsSectionTwoes = async () => {
  try {
    const response = await api.get("/AboutUsSectionTwoes");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createAboutUsSectionTwo = async (data) => {
  try {
    const response = await api.post("/AboutUsSectionTwoes", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchAboutUsSectionTwoById = async (id) => {
  try {
    const response = await api.get(`/AboutUsSectionTwoes/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateAboutUsSectionTwo = async (id, data) => {
  try {
    const response = await api.put(`/AboutUsSectionTwoes/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteAboutUsSectionTwo = async (id) => {
  try {
    const response = await api.delete(`/AboutUsSectionTwoes/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


//About Us Three

export const getAllAboutUsSectionThrees = async () => {
  try {
    const response = await api.get("/AboutUsSectionThrees");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createAboutUsSectionThree = async (data) => {
  try {
    const response = await api.post("/AboutUsSectionThrees", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchAboutUsSectionThreeById = async (id) => {
  try {
    const response = await api.get(`/AboutUsSectionThrees/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateAboutUsSectionThree = async (id, data) => {
  try {
    const response = await api.put(`/AboutUsSectionThrees/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteAboutUsSectionThree = async (id) => {
  try {
    const response = await api.delete(`/AboutUsSectionThrees/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


//About Us Four

export const getAllAboutUsSectionFours = async () => {
  try {
    const response = await api.get("/AboutUsSectionFours");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createAboutUsSectionFour = async (data) => {
  try {
    const response = await api.post("/AboutUsSectionFours", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchAboutUsSectionFourById = async (id) => {
  try {
    const response = await api.get(`/AboutUsSectionFours/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateAboutUsSectionFour = async (id, data) => {
  try {
    const response = await api.put(`/AboutUsSectionFours/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteAboutUsSectionFour = async (id) => {
  try {
    const response = await api.delete(`/AboutUsSectionFours/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


//About Us Five

export const getAllAboutUsSectionFives = async () => {
  try {
    const response = await api.get("/AboutUsSectionFives");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createAboutUsSectionFive = async (data) => {
  try {
    const response = await api.post("/AboutUsSectionFives", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchAboutUsSectionFiveById = async (id) => {
  try {
    const response = await api.get(`/AboutUsSectionFives/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateAboutUsSectionFive = async (id, data) => {
  try {
    const response = await api.put(`/AboutUsSectionFives/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteAboutUsSectionFive = async (id) => {
  try {
    const response = await api.delete(`/AboutUsSectionFives/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};




export const getAllHelpSectionOnes = async () => {
  try {
    const response = await api.get("/HelpSectionOnes");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createHelpSectionOne = async (data) => {
  try {
    const response = await api.post("/HelpSectionOnes", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchHelpSectionOneById = async (id) => {
  try {
    const response = await api.get(`/HelpSectionOnes/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateHelpSectionOne = async (id, data) => {
  try {
    const response = await api.put(`/HelpSectionOnes/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteHelpSectionOne = async (id) => {
  try {
    const response = await api.delete(`/HelpSectionOnes/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


//Help Section Twoes

export const getAllHelpSectionTwoes = async () => {
  try {
    const response = await api.get("/HelpSectionTwoes");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createHelpSectionTwo = async (data) => {
  try {
    const response = await api.post("/HelpSectionTwoes", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchHelpSectionTwoById = async (id) => {
  try {
    const response = await api.get(`/HelpSectionTwoes/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateHelpSectionTwo = async (id, data) => {
  try {
    const response = await api.put(`/HelpSectionTwoes/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteHelpSectionTwo = async (id) => {
  try {
    const response = await api.delete(`/HelpSectionTwoes/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};



//Help Page Threes 

export const getAllHelpSectionThrees = async () => {
  try {
    const response = await api.get("/HelpSectionThrees");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createHelpSectionThree = async (data) => {
  try {
    const response = await api.post("/HelpSectionThrees", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchHelpSectionThreeById = async (id) => {
  try {
    const response = await api.get(`/HelpSectionThrees/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateHelpSectionThree = async (id, data) => {
  try {
    const response = await api.put(`/HelpSectionThrees/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteHelpSectionThree = async (id) => {
  try {
    const response = await api.delete(`/HelpSectionThrees/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};



//Help Page Four 

export const getAllHelpSectionFours = async () => {
  try {
    const response = await api.get("/HelpSectionFours");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createHelpSectionFour = async (data) => {
  try {
    const response = await api.post("/HelpSectionFours", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchHelpSectionFourById = async (id) => {
  try {
    const response = await api.get(`/HelpSectionFours/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateHelpSectionFour = async (id, data) => {
  try {
    const response = await api.put(`/HelpSectionFours/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteHelpSectionFour = async (id) => {
  try {
    const response = await api.delete(`/HelpSectionFours/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


//Template Section Page

export const getAllTemplateSectionOnes = async () => {
  try {
    const response = await api.get("/TemplateSectionOnes");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createTemplateSectionOne = async (data) => {
  try {
    const response = await api.post("/TemplateSectionOnes", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const fetchTemplateSectionOneById = async (id) => {
  try {
    const response = await api.get(`/TemplateSectionOnes/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateTemplateSectionOne = async (id, data) => {
  try {
    const response = await api.put(`/TemplateSectionOnes/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteTemplateSectionOne = async (id) => {
  try {
    const response = await api.delete(`/TemplateSectionOnes/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};



//Orders

export const placeOrder = async (data) => {
  try {
    const response = await api.post("/Order/PlaceOrder", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateOrder = async (orderId, data) => {
  try {
    const response = await api.put(`/Order/update/${orderId}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getAllOrders = async () => {
  try {
    const response = await api.get("/Order");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteOrder = async (orderId) => {
  try {
    const response = await api.delete(`/Order/${orderId}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getOrderById = async (orderId) => {
  try {
    const response = await api.get(`/Order/${orderId}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getOrdersByUserId = async (userId) => {
  try {
    const response = await api.get(`/Order/user/${userId}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getOrderDetailsById = async (orderId) => {
  try {
    const response = await api.get(`/Order/Details/${orderId}`);
    console.log(response.data);
    
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getFilteredOrders = async (filterParams) => {
  try {
    const response = await api.get("/Order/Filter", {
      params: filterParams,  
    });
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//order-status

export const getAllOrderStatuses = async () => {
  try {
    const response = await api.get("/OrderStatus/list");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


//Order-Items

export const addOrderItem = async (data) => {
  try {
    const response = await api.post("/OrderItems", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateOrderItem = async (id, data) => {
  try {
    const response = await api.put(`/OrderItems/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getAllOrderItems = async () => {
  try {
    const response = await api.get("/OrderItems");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteOrderItem = async (id) => {
  try {
    const response = await api.delete(`/OrderItems/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getOrderItemById = async (id) => {
  try {
    const response = await api.get(`/OrderItems/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getOrderItemsByOrderId = async (orderId) => {
  try {
    const response = await api.get(`/OrderItems/ByOrder/${orderId}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


//Category

export const getAllCategory = async () => {
  try {
    const response = await api.get("/Category");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createCategory = async (data) => {
  try {
    const response = await api.post("/Category", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getCategoryById = async (id) => {
  try {
    const response = await api.get(`/Category/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateCategory = async (id, data) => {
  try {
    const response = await api.put(`/Category/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteCategory = async (id) => {
  try {
    const response = await api.delete(`/Category/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


//Category Type

export const getAllCategoryTypes = async () => {
  try {
    const response = await api.get("/CategoryType");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createCategoryType = async (data) => {
  try {
    const response = await api.post("/CategoryType", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getCategoryTypeById = async (id) => {
  try {
    const response = await api.get(`/CategoryType/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateCategoryType = async (id, data) => {
  try {
    const response = await api.put(`/CategoryType/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteCategoryType = async (id) => {
  try {
    const response = await api.delete(`/CategoryType/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

//User



export const loginUser = async (identifier, password) => {
  const payload = {
    emailId: identifier,
    mobileNo: identifier,
    password: password,
  };

  try {
    const response = await api.post("/Users/login", payload);

    if (response.data) {
      return response;
    } else {
      throw new Error("Invalid login credentials");
    }
  } catch (error) {
    const message =
      error.response?.data?.message || "Invalid email or password";
    throw new Error(message);
  }
};



export const getAllUsers = async () => {
  try {
    const response = await api.get("/Users");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createUser = async (data) => {
  try {
    const response = await api.post("/Users", data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getUserById = async (id) => {
  try {
    const response = await api.get(`/Users/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateUser = async (id, data) => {
  try {
    const response = await api.put(`/Users/${id}`, data);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteUser = async (id) => {
  try {
    const response = await api.delete(`/Users/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getUsersByRole = async (roleId) => {
  try {
    const response = await api.get(`/Users/ByRole/${roleId}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


//Custom Designs


export const getAllCustomDesigns = async () => {
  try {
    const response = await api.get("/CustomDesigns");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createCustomDesign = async (designData) => {
  try {
    const response = await api.post("/CustomDesigns", designData);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getCustomDesignById = async (id) => {
  try {
    const response = await api.get(`/CustomDesigns/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateCustomDesignById = async (id, updatedData) => {
  try {
    const response = await api.put(`/CustomDesigns/${id}`, updatedData);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteCustomDesignById = async (id) => {
  try {
    const response = await api.delete(`/CustomDesigns/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getCustomDesignByDesignId = async (designId) => {
  try {
    const response = await api.get(`/customdesigns/design/${designId}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getCustomDesignsByUserId = async (userId) => {
  try {
    const response = await api.get(`/CustomDesigns/user/${userId}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


//User-shipping address


export const getAllUserShippingAddresses = async () => {
  try {
    const response = await api.get("/UserShippingAddress");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createUserShippingAddress = async (addressData) => {
  try {
    const response = await api.post("/UserShippingAddress", addressData);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getUserShippingAddressById = async (id) => {
  try {
    const response = await api.get(`/UserShippingAddress/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateUserShippingAddressById = async (id, updatedData) => {
  try {
    const response = await api.put(`/UserShippingAddress/${id}`, updatedData);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteUserShippingAddressById = async (id) => {
  try {
    const response = await api.delete(`/UserShippingAddress/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getUserShippingAddressesByUserId = async (userId) => {
  try {
    const response = await api.get(`/UserShippingAddress/ByUserId/${userId}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


//products

export const getProductBySkuId = async (skuID_Master) => {
  try {
    const response = await api.get(`/Products/${skuID_Master}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};



// WebImages APIs

export const uploadWebImage = async (formData) => {
  try {
    const response = await multipartApi.post("/webimages/upload", formData);
    return response;
  } catch (error) {
    console.error("API Upload Error:", error);
    throw error;
  }
};


export const deleteWebImage = async (imageUrl) => {
  try {
    const response = await api.delete(`/webimages/delete`, {
      params: { imageUrl },
    });
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


export const fetchWebImages = async () => {
  try {
    const response = await api.get("/webimages/list");
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


//Faq


export const getFAQs = async () => {
  try {
    const response = await api.get('/FAQs');
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createFAQ = async (faqData) => {
  try {
    const response = await api.post('/FAQs', faqData);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getAllFAQs = async () => {
  try {
    const response = await api.get('/FAQs/All');
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getFAQById = async (id) => {
  try {
    const response = await api.get(`/FAQs/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateFAQById = async (id, updatedData) => {
  try {
    const response = await api.put(`/FAQs/${id}`, updatedData);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteFAQById = async (id) => {
  try {
    const response = await api.delete(`/FAQs/${id}`);
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};


//Dashboard

export const getDashboardStats = async () => {
  try {
    const response = await api.get('/Dashboard/Stats');
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getOrderStatusCounts = async () => {
  try {
    const response = await api.get('/Dashboard/OrderStatusCounts');
    return response;
  } catch (error) {
    return handleApiError(error);
  }
};
