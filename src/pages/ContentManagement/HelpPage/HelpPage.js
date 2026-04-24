import React, { useState } from "react";
import "./HelpPage.scss";

import HelpPageOnes from "./HelpPageOnes";
import HelpPageTwoes from "./HelpPageTwoes";
import HelpPageThrees from "./HelpPageThrees";
import HelpPageFours from "./HelpPageFours";

const HelpPage = () => {
  const [activeTab, setActiveTab] = useState(1);

  const handleTabClick = (index) => {
    setActiveTab(index);
  };

  return (
    <div className="help-page">
      <div className="help-container box-shadow">
        <div className="help-head p-15">
          <h3>Help Page</h3>
        </div>

        <div className="help-tabs-container" style={{ overflowX: "auto" }}>
          <div className="help-tabs">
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
          </div>
        </div>
        <div className="help-page-content">
          <div className="help-page-content1 ">
            {activeTab === 1 && <HelpPageOnes />}
            {activeTab === 2 && <HelpPageTwoes />}
            {activeTab === 3 && <HelpPageThrees />}
            {activeTab === 4 && <HelpPageFours />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
