import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "../pages/Dashboard/Dashboard";
import BrandManagement from "../pages/ProductManagement/BrandManagement";
import InventoryManagement from "../pages/InventoryManagement/InventoryManagement";
import OrderManagement from "../pages/OrderManagement/OrderManagement";
import Employees from "../pages/Employee/Employees";
import Roles from "../pages/Employee/Roles";
import Customers from "../pages/Customer/Customers";
import AddressTypes from "../pages/Customer/AddressTypes";
import Countries from "../pages/Customer/Countries";
import ProductFeatures from "../pages/ProductFeature/ProductFeatures";
import Colors from "../pages/ProductFeature/Colors";
import Decorations from "../pages/ProductFeature/Decorations";
import Fits from "../pages/ProductFeature/Fits";
import Materials from "../pages/ProductFeature/Materials";
import Necklines from "../pages/ProductFeature/Necklines";
import Sizes from "../pages/ProductFeature/Sizes";
import Styles from "../pages/ProductFeature/Styles";
import Types from "../pages/ProductFeature/Types";
import Templates from "../pages/Templates/Templates";
import TemplateGroups from "../pages/Templates/TemplateGroups";
import TemplateCategories from "../pages/Templates/TemplateCategories";
import TemplateImages from "../pages/Templates/TemplateImages";
import AddProduct from "../pages/ProductManagement/AddProduct/AddProduct";
import ErrorPage from "../pages/Error/ErrorPage";
import ErrorSubPage from "../pages/Error/ErrorSubPage";

//import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

import Login from "../pages/Login/Login";
import MainRouting from "./MainRouting/MainRouting";
import PrivateRoute from "./PrivateRoute";
import HomePage from "../pages/ContentManagement/HomePage/HomePage";
import AboutPage from "../pages/ContentManagement/About/AboutPage";
import HelpPage from "../pages/ContentManagement/HelpPage/HelpPage";
import TemplatePage from "../pages/ContentManagement/Template/TemplatePage";
import TshirtsSection from "../pages/Tshirts/TshirtsSection";
import AddTshirt from "../pages/Tshirts/AddTshirt/AddTshirt";
import ViewOrder from "../pages/OrderManagement/ViewOrder";
import CategoryTypes from "../pages/Category/CategoryTypes";
import Category from "../pages/Category/Category";
import CustomerDetails from "../pages/Customer/CustomerDetails";
import LogisticsAddresses from "../pages/LogisticsAddresses/LogisticsAddresses";
import PrintingPriceRanges from "../pages/PrintingPriceRanges/PrintingPriceRanges";
import ProductStyles from "../pages/ProductStyles/ProductStyles";


//import { element } from "prop-types";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Login />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/main",
      element: (
        <PrivateRoute>
          <MainRouting />
        </PrivateRoute>
      ),
      errorElement: <ErrorSubPage />,
      children: [
        {
          index: true,
          path: "Dashboard",
          element: <Dashboard />,
        },
        {
          path: "BrandManagement",
          id: "brand-data",
          element: <BrandManagement />,
          //loader: brandLoader,
          //action: brandAction,
        },
        {
          path: "OrderManagement",
          element: <OrderManagement />,
        },
         {
          path: "ViewOrder/:id",
          element: < ViewOrder/>,
        },
        {
          path: "AddTshirt",
          element: <AddTshirt />,
        },
        {
          path: "HomePage",
          element: <HomePage />,
        },
        {
          path: "AboutPage",
          element: <AboutPage />,
        },
        {
          path: "TemplatePage",
          element: <TemplatePage />,
        },
        {
          path: "HelpPage",
          element: <HelpPage />,
        },
        {
          path: "InventoryManagement",
          element: <InventoryManagement />,
        },
        {
          path: "Employees",
          element: <Employees />,
        },
        {
          path: "LogisticsAddresses",
          element: <LogisticsAddresses />,
        },
        {
          path: "PrintingPriceRanges",
          element: <PrintingPriceRanges />,
        },
        {
          path: "ProductStyles",
          element: <ProductStyles />,
        },
        {
          path: "Roles",
          element: <Roles />,
        },
        {
          path: "Customers",
          element: <Customers />,
        },
        {
          path: "CustomerDetails/:id",
          element: <CustomerDetails />,
        },
        {
          path: "AddressTypes",
          element: <AddressTypes />,
        },
        { path: "Countries", element: <Countries /> },
        { path: "ProductFeatures", element: <ProductFeatures /> },
        {
          path: "Colors",
          element: <Colors />,
        },
        {
          path: "Decorations",
          element: <Decorations />,
        },
        { path: "Fits", element: <Fits /> },
        {
          path: "Materials",
          element: <Materials />,
        },
        {
          path: "Necklines",
          element: <Necklines />,
        },
        {
          path: "Sizes",
          element: <Sizes />,
        },
        {
          path: "Styles",
          element: <Styles />,
        },
        {
          path: "EmployeTypeses",
          element: <Types />,
        },
        {
          path: "Templates",
          element: <Templates />,
        },
        {
          path: "TemplateCategories",
          element: <TemplateCategories />,
        },
        {
          path: "TemplateGroups",
          element: <TemplateGroups />,
        },
        {
          path: "TemplateImages",
          element: <TemplateImages />,
        },
        {
          path: "AddProduct",
          element: <AddProduct />,
        },
        {
          path: "Tshirts",
          element: <TshirtsSection />,
        },
         {
          path: "Category",
          element: <Category />,
        },
         {
          path: "CategoryTypes",
          element: <CategoryTypes />,
        },
      ],
    },
  ]);
  return (
    <RouterProvider router={router} />
    // <Router>
    //   <Switch>
    //     <Route exact path="/" component={Login} />
    //     <PrivateRoute path="/main" component={MainRouting} />
    //   </Switch>
    // </Router>
  );
};

export default AppRouter;
