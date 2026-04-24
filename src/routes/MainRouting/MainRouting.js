import React, { useState } from "react";

import "./MainRouting.scss";
import { useSelector } from "react-redux";
import { selectAuth } from "../../redux/slices/authSlice";
import { Outlet, Navigate } from "react-router-dom";
import SideNav from "../../components/SideNav/SideNav";
import Navbar from "../../components/Navbar/Navbar";
import Loading from "../../utils/Loading/Loading";

const MainRouting = () => {
  // const navigation = useNavigation();
  const auth = useSelector(selectAuth);
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);

  if (!auth.isAuthenticated) {
    return <Navigate to="/" />;
  }

  return (
    <>
    <Loading /> 
      <div className="app">
        <div className={`sidenav-area`}>
          <SideNav />
        </div>

        <div className="main">
          <div className="main-nav">
            <Navbar />
          </div>

          {/* Loading Banner */}
          {/* {navigation.state === "loading" && (
            <div className="loading-banner">
              <p>Loading...</p>
            </div>
          )} */}

          <main className="main-contents">
            {/* {navigation.state === "loading" && (
              <p style={{ color: "blue" }}>Loading...</p>
            )} */}
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
};

export default MainRouting;
