import React, { useState } from "react";
import "./TemplatePage.scss";

import TemplateSectionOnes from "./TemplateSectionOnes";

const TemplatePage = () => {
  const [activeTab, setActiveTab] = useState(1);

  const handleTabClick = (index) => {
    setActiveTab(index);
  };

  return (
    <div className="template-page">
      <div className="template-container box-shadow">
        <div className="template-head p-15">
          <h3>Template Page</h3>
        </div>

        <div className="template-tabs-container" style={{ overflowX: "auto" }}>
          <div className="template-tabs">
            <div
              className={`tab ${activeTab === 1 ? "active" : ""}`}
              onClick={() => handleTabClick(1)}
            >
              Section 1
            </div>
            
           
          </div>
        </div>
        <div className="template-page-content">
          <div className="template-page-content1 ">
            {activeTab === 1 && <TemplateSectionOnes />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatePage;
