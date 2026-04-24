import React, { useState } from "react";
import "./HomePage.scss";
import HeroSection from "./HeroSection";
import FeaturesSection from "./FeaturesSection";
import HowItsWorksSection from "./HowItsWorksSection";
import TestimoniesSection from "./TestimoniesSection";
import FaqSection from "./FaqSection";

const HomePage = () => {
  const [activeTab, setActiveTab] = useState(1);

  const handleTabClick = (index) => {
    setActiveTab(index);
  };

  return (
    <div className="hero-page">
      <div className="hero-container box-shadow">
        <div className="hero-head p-15">
          <h3>Hero Page</h3>
        </div>

        <div className="hero-tabs-container" style={{ overflowX: "auto" }}>
          <div className="hero-tabs">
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
        <div className="hero-page-content">
          <div className="hero-page-content1 ">
            {activeTab === 1 && <HeroSection />}
            {activeTab === 2 && <FeaturesSection />}
            {activeTab === 3 && <HowItsWorksSection />}
            {activeTab === 4 && <TestimoniesSection />}
            {activeTab === 5 && <FaqSection />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
