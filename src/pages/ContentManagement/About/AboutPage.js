import React, { useState } from "react";
import "./AboutPage.scss";
import AboutusTops from "./AboutusTops";
import AboutUsSectionTwoes from "./AboutUsSectionTwoes";
import AboutUsSectionThrees from "./AboutUsSectionThrees";
import AboutUsSectionFours from "./AboutUsSectionFours";
import AboutUsSectionFives from "./AboutUsSectionFives";

const AboutPage = () => {
  const [activeTab, setActiveTab] = useState(1);

  const handleTabClick = (index) => {
    setActiveTab(index);
  };

  return (
    <div className="about-page">
      <div className="about-container box-shadow">
        <div className="about-head p-15">
          <h3>About Page</h3>
        </div>

        <div className="about-tabs-container" style={{ overflowX: "auto" }}>
          <div className="about-tabs">
            <div
              className={`tab ${activeTab === 1 ? "active" : ""}`}
              onClick={() => handleTabClick(1)}
            >
              Section 1
            </div>
            <div
              className={`tab ${activeTab === 2 ? "active" : ""}`}
              onClick={() => handleTabClick(2)}
            >
              Section 2
            </div>
            <div
              className={`tab ${activeTab === 3 ? "active" : ""}`}
              onClick={() => handleTabClick(3)}
            >
              Section 3
            </div>
            <div
              className={`tab ${activeTab === 4 ? "active" : ""}`}
              onClick={() => handleTabClick(4)}
            >
              Section 4
            </div>
            <div
              className={`tab ${activeTab === 5 ? "active" : ""}`}
              onClick={() => handleTabClick(5)}
            >
              Section 5
            </div>
          </div>
        </div>
        <div className="about-page-content">
          <div className="about-page-content1 ">
            {activeTab === 1 && <AboutusTops />}
            {activeTab === 2 && <AboutUsSectionTwoes />}
            {activeTab === 3 && <AboutUsSectionThrees />}
            {activeTab === 4 && <AboutUsSectionFours />}
            {activeTab === 5 && <AboutUsSectionFives />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
