import React, { useState } from "react";
import { useRouteError } from "react-router-dom";

import "../../routes/MainRouting/MainRouting.scss";
import SideNav from "../../components/SideNav/SideNav";
import Navbar from "../../components/Navbar/Navbar";

const ErrorSubPage = () => {
  const error = useRouteError();
  let errorData = null;
  //const errorData = error.data ? JSON.parse(error.data) : null;
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);

  if (error.data) {
    try {
      errorData = JSON.parse(error.data);
      if (errorData && errorData.message) {
        message = errorData.message; 
      }
    } catch (e) {
      console.error("Error parsing the error data:", e);
    }
  }

  let title = "An error Occured";
  let message = "Something went wrong!";

  if (error.status === 500) {
    message = errorData.message;
  }

  if (error.status === 404) {
    title = "Not Found";
    message = "Could not find Resource.";
  }

  const toggleSideNav = () => {
    setIsSideNavOpen(!isSideNavOpen);
  };

  return (
    <>
      <div className="app">
        <div className={`sidenav ${isSideNavOpen ? "open" : ""}`}>
          <SideNav toggleSideNav={toggleSideNav} />
        </div>

        <div className="main">
          <div className="main-nav">
            <button className="menu-icon" onClick={toggleSideNav}>
              ☰ {/* Menu icon */}
            </button>

            <Navbar />
          </div>
          <main className="main-contents">
            <div style={{ textAlign: "center" }}>
              <h1> {title} </h1>
              <h3>{message}</h3>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default ErrorSubPage;
