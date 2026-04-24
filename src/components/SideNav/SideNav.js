import React, { useState } from "react";
import Image from "../../assets/logo1.png";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";
import "./sideNav.scss";
import { NavLink, useLocation } from 'react-router-dom';
import { RiDashboardHorizontalFill } from "react-icons/ri";
import { CiLogout } from "react-icons/ci";
import { FaAngleDown, FaAngleUp } from "react-icons/fa6";
import { MdManageAccounts } from "react-icons/md";
import { IoHomeOutline } from "react-icons/io5";
import { FaListAlt } from "react-icons/fa";
import { MdOutlineShoppingCartCheckout } from "react-icons/md";
import { MdOutlineInventory } from "react-icons/md";
import { GrUserWorker } from "react-icons/gr";
import { IoRibbon } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { FaUsers } from "react-icons/fa6";
import { FaAddressCard } from "react-icons/fa";
import { MdPlace } from "react-icons/md";
import { BiLogoProductHunt } from "react-icons/bi";
import { HiColorSwatch } from "react-icons/hi";
import { GiNecklaceDisplay } from "react-icons/gi";
import { FiTag } from "react-icons/fi";
import { SiAntdesign } from "react-icons/si";
import { DiMaterializecss } from "react-icons/di";
import { MdOutlineStyle } from "react-icons/md";
import { PiTShirtFill } from "react-icons/pi";
import { LuClipboardType } from "react-icons/lu";
import { BiSolidCustomize } from "react-icons/bi";
import { MdDesignServices } from "react-icons/md";
import { LuGroup } from "react-icons/lu";
import { BiSolidCategoryAlt } from "react-icons/bi";
import { LuUngroup } from "react-icons/lu";
import { BsBodyText } from "react-icons/bs";
import { IoIosHelpCircleOutline } from "react-icons/io";
import { LuLayoutTemplate } from "react-icons/lu";
import { FaClipboardList} from "react-icons/fa";
import { MdOutlineBrush, MdCategory } from "react-icons/md";
import { TbListDetails } from "react-icons/tb";
import { AiOutlineAppstore } from "react-icons/ai";

import { FaMapMarkedAlt } from "react-icons/fa";
import { RiPriceTag3Line } from "react-icons/ri";

const SideNav = () => {
  console.log("baseURL: " + process.env.REACT_APP_API_URL);


  const location = useLocation();
  const isOrderActive = location.pathname.includes('/OrderManagement') || location.pathname.includes('/ViewOrder');
  
  const isCustomersActive = location.pathname.includes('/Customers') || location.pathname.includes('/CustomerDetails');

  const navigate = useNavigate();
  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  const dispatch = useDispatch();

  const handleSideNav = () => {
    // toggleDropdown();
    scrollToTop();
  };

  const handleLogout = () => {
    dispatch(logout());
    handleSideNav();
    toggleDropdown();
    navigate("/");
  };

  const [activeDropdown, setActiveDropdown] = useState(null);

  // const toggleDropdown = (index) => {
  //   setActiveDropdown(index === activeDropdown ? null : index);
  // };

  const toggleDropdown = (index) => {
    if (index === activeDropdown) {
      setActiveDropdown(null);
      setActiveSubDropdown(null);
    } else {
      setActiveDropdown(index);
      setActiveSubDropdown(null);
    }
  };


  const [activeSubDropdown, setActiveSubDropdown] = useState(null);

  const toggleSubDropdown = (index) => {
    setActiveSubDropdown(index === activeSubDropdown ? null : index);
  };

  return (
    <div className="sidenav">
      <div className={`sidenav-container`}>
        <div className="sidenav-logo">
          <img src={Image} alt="Logo" /> 
        </div>

        <div className="sidenav-data">
          <div className="sidenav-lists">
            <NavLink
              className="sidenav-list"
              activeClassName="active"
              onClick={handleSideNav}
              exact
              to="Dashboard"
            >
              <RiDashboardHorizontalFill /> Dashboard
            </NavLink>
            <>
              <button className="side-nav-dropdown-btn"   onClick={() => toggleDropdown(6)}  >
                <span className="s-tex">
                <FaClipboardList /> 
                    Content Management
                </span>
                <span className="dropdown-icon">
                  {activeDropdown === 6 ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </button>
              <div className={`dropdown-container ${ activeDropdown === 6 ? "active" : ""  }`}>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="HomePage" >
                  <IoHomeOutline  />
                  <span>Home Page </span>
                </NavLink>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="AboutPage" >
                  <BsBodyText   />
                  <span>About Page </span>
                </NavLink>

                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="TemplatePage" >
                  <LuLayoutTemplate />
                  <span>Template Page</span>
                </NavLink>
               
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="HelpPage" >
                  <IoIosHelpCircleOutline />
                  <span>Help Page</span>
                </NavLink>

              </div>
            </>
            <NavLink
                to="/main/OrderManagement"
                className={isOrderActive ? "sidenav-list active" : "sidenav-list"}
                onClick={handleSideNav}
              >
                <MdOutlineShoppingCartCheckout />
                <span>Order Management</span>
            </NavLink>
            
            <NavLink
                to="/main/LogisticsAddresses"
                className="sidenav-list"  activeClassName="active"  onClick={handleSideNav}
              >
               <FaMapMarkedAlt />
                <span>LogisticsAddresses</span>
            </NavLink>
            <NavLink
                to="/main/PrintingPriceRanges"
                className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
              >
                  <RiPriceTag3Line />
                <span>PrintingPriceRanges</span>
            </NavLink>

            <>
              {/* <button
                className="side-nav-dropdown-btn"
                onClick={() => toggleDropdown(1)}
              >
                <span className="s-tex">
                  <MdManageAccounts />
                  Operations
                </span>
                <span className="dropdown-icon">
                  {activeDropdown === 1 ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </button> */}
              <div
                className={`dropdown-container ${
                  activeDropdown === 1 ? "active" : ""
                }`}
              >
                {/* <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="BrandManagement" >
                  <FaListAlt />
                  <span>Brands Management </span>
                </NavLink> */}
               
                <NavLink
                  to="/main/OrderManagement"
                  className={isOrderActive ? "sidenav-list active" : "sidenav-list"}
                  onClick={handleSideNav}
                >
                  <MdOutlineShoppingCartCheckout />
                  <span>Order Management</span>
                </NavLink>

                {/* <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="InventoryManagement" >
                  <MdOutlineInventory />
                  <span>Inventory Management </span>
                </NavLink> */}

              </div>
            </>

            <>
              {/* <button className="side-nav-dropdown-btn"   onClick={() => toggleDropdown(2)}  >
                <span className="s-tex">
                  <GrUserWorker />
                  Employee Details
                </span>
                <span className="dropdown-icon">
                  {activeDropdown === 2 ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </button> */}
              <div className={`dropdown-container ${ activeDropdown === 2 ? "active" : ""  }`}>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="Employees" >
                  <FaListAlt />
                  <span>Employees </span>
                </NavLink>
                {/* <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="Roles" >
                  <IoRibbon />
                  <span>Roles </span>
                </NavLink> */}
              </div>
            </>
            <>
              {/* <button className="side-nav-dropdown-btn"   onClick={() => toggleDropdown(3)}  >
                <span className="s-tex">
                  <FaUser />
                  Customer Details
                </span>
                <span className="dropdown-icon">
                  {activeDropdown === 3 ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </button> */}

              <div className={`dropdown-container ${ activeDropdown === 3 ? "active" : ""  }`}>

                <NavLink
                  to="/main/Customers"
                  className={isCustomersActive ? "sidenav-list active" : "sidenav-list"}
                  onClick={handleSideNav}
                >
                  <FaUsers />
                  <span>Customers</span>
                </NavLink>

                {/* <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="AddressTypes" >
                  <FaAddressCard />
                  <span>Address Types </span>
                </NavLink>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="Countries" >
                  <MdPlace />
                  <span>Countries </span>
                </NavLink> */}
              </div>
            </>
            <>
              {/* <button className="side-nav-dropdown-btn"   onClick={() => toggleDropdown(4)}  >
                <span className="s-tex">
                  <BiLogoProductHunt />
                  Product Design
                </span>
                <span className="dropdown-icon">
                  {activeDropdown === 4 ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </button> */}
              <div className={`dropdown-container ${ activeDropdown === 4 ? "active" : ""  }`}>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="ProductFeatures" >
                  <BiLogoProductHunt />
                  <span>Product Features </span>
                </NavLink>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="Colors" >
                  <HiColorSwatch />
                  <span>Colors </span>
                </NavLink>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="Necklines" >
                  <GiNecklaceDisplay />
                  <span>Necklines </span>
                </NavLink>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="Fits" >
                  <FiTag />
                  <span>Fits </span>
                </NavLink>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="Decorations" >
                  <SiAntdesign />
                  <span>Decorations </span>
                </NavLink>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="Materials" >
                  <DiMaterializecss />
                  <span>Materials </span>
                </NavLink>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="Sizes" >
                  <FiTag />
                  <span>Sizes </span>
                </NavLink>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="Styles" >
                  <MdOutlineStyle />
                  <span>Styles </span>
                </NavLink>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="EmployeTypeses" >
                  <LuClipboardType />
                  <span>Types </span>
                </NavLink>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="TShirts" >
                  <PiTShirtFill />
                  <span>T-Shirts </span>
                </NavLink>
              </div>
            </>

               <>
            <button className="side-nav-dropdown-btn" onClick={() => toggleDropdown(9)}>
              <span className="s-tex">
                <MdManageAccounts />
                Masters
              </span>
              <span className="dropdown-icon">
                {activeDropdown === 9 ? <FaAngleUp /> : <FaAngleDown />}
              </span>
            </button>

            <div className={`dropdown-container ${activeDropdown === 9 ? "active" : ""}`}>

             <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
              to="Employees" >
              <FaListAlt />
              <span>Employees </span>
            </NavLink>

            <NavLink
              to="/main/Customers"
              className={isCustomersActive ? "sidenav-list active" : "sidenav-list"}
              onClick={handleSideNav}
            >
              <FaUsers />
              <span>Customers</span>
            </NavLink>

            <>
             <button className="side-nav-dropdown-btn" onClick={() => toggleSubDropdown(8)}>
                <span className="s-tex">
                   <MdCategory />
                  Category
                </span>
                <span className="dropdown-icon">
                  {activeSubDropdown  === 8 ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </button>
              <div className={`dropdown-container ${ activeSubDropdown  === 8 ? "active" : ""  }`}>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="Category" >
                  <AiOutlineAppstore />
                  <span>Category</span>
                </NavLink>  
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="CategoryTypes" >
                   <TbListDetails />
                  <span>Category Types </span>
                </NavLink>          
              </div>
            </>

            </div>

            </>
            <>
              <button className="side-nav-dropdown-btn"   onClick={() => toggleDropdown(5)}  >
                <span className="s-tex">
                  <MdOutlineBrush />
                  Template Design
                </span>
                <span className="dropdown-icon">
                  {activeDropdown === 5 ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </button>
              <div className={`dropdown-container ${ activeDropdown === 5 ? "active" : ""  }`}>
                
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="TemplateGroups" >
                  <LuGroup />
                  <span>Template Groups </span>
                </NavLink>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="TemplateCategories" >
                  <LuUngroup />
                  <span>Template Categories </span>
                </NavLink>
                 <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="Templates" >
                  <MdDesignServices />
                  <span>Templates </span>
                </NavLink>
                {/* <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="TemplateImages" >
                  <BiSolidCategoryAlt />
                  <span>Template Images </span>
                </NavLink> */}
               
                
              </div>
            </>      

            {/* <>
              <button className="side-nav-dropdown-btn"   onClick={() => toggleDropdown(7)}  >
                <span className="s-tex">
                  <BiSolidCustomize />
                  T-Shirts
                </span>
                <span className="dropdown-icon">
                  {activeDropdown === 5 ? <FaAngleUp /> : <FaAngleDown />}
                </span>
              </button>
              <div className={`dropdown-container ${ activeDropdown === 7 ? "active" : ""  }`}>
                <NavLink  className="sidenav-list"  activeClassName="active" onClick={handleSideNav}
                  to="Tshirts" >
                  <MdDesignServices />
                  <span>T-Shirts </span>
                </NavLink>
                 
              </div>
            </> */}
          </div>

          <div className="sidenav-logout">
            <p className="sidenav-list" onClick={handleLogout}> <CiLogout /> Logout</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideNav;
