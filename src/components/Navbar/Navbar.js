import React, { useState, useEffect } from "react";
//import { useSelector } from "react-redux";
import "./Navbar.scss";

const Navbar = () => {
  const [currentDateTime, setCurrentDateTime] = useState("");

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const formattedDateTime = now.toLocaleString("en-US", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      setCurrentDateTime(formattedDateTime);
    };

    updateDateTime(); 
    const intervalId = setInterval(updateDateTime, 60000); 

    return () => clearInterval(intervalId); 
  }, []); 

  // Get user details from Redux store
  // const userName = useSelector((state) => state.auth.user.userName);
  // const roleName = useSelector((state) => state.auth.user.roleName);

  return (
    <div className="navbar-container">
      <div className="navbar-head">
        <h1>KustomTee</h1>
      </div>

      <div className="navbar-details">
        <div className="navbar-profile">
          <div className="profile-details">
            {/* <h5>{userName}</h5> */}
            <h5>Admin</h5>
            {/* <p>{roleName}</p> */}
            <p>{currentDateTime}</p>
          </div>
          {/* <BsThreeDotsVertical /> */}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
