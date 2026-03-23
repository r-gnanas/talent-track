import React, { useEffect, useState } from "react";
import * as FaIcons from "react-icons/fa";
import * as AiIcons from "react-icons/ai";
import { SidebarData } from "./SidebarData";
import SubMenu from "./SubMenu";
import { IconContext } from "react-icons/lib";
import * as MdIcons from "react-icons/md";
import "../styles/sidebar.css";
import { useNavigate } from "react-router-dom";
import { logout as logoutUser } from "../services/AuthServiceLocal";

const Sidebar = () => {
    const [sidebar, setSidebar] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        document.body.classList.toggle("sidebar-open", sidebar);
        document.body.classList.toggle("sidebar-closed", !sidebar);

        return () => {
            document.body.classList.remove("sidebar-open", "sidebar-closed");
        };
    }, [sidebar]);

    const showSidebar = () => setSidebar(!sidebar);

    const [dropdown, setDropdown] = useState(false);
    const toggleDropdown = () => setDropdown(!dropdown);
    const logout = () => {
        console.log("Logging out user...");
        logoutUser();
        setDropdown(false);
        navigate("/");
    };

    return (
        <>
            <IconContext.Provider value={{ color: "#fff" }}>
                <div className="sidebar-topbar">
                    <button type="button" className="sidebar-nav-icon sidebar-icon-button" onClick={showSidebar}>
                        <FaIcons.FaBars
                        />
                    </button>
                    <h1 className="headerText">
                        <i>Pru</i>
                        <span className="headerText360">360</span>
                    </h1>
                    <button type="button" className="sidebar-nav-icon sidebar-user-trigger sidebar-icon-button" onClick={toggleDropdown}>
                        <FaIcons.FaUserCircle className="sidebar-user-icon" />
                        {dropdown && (
                            <div className="sidebar-dropdown">
                                <MdIcons.MdLogout className="sidebar-logout-icon" />
                                <span></span>
                                <button type="button" className="sidebar-dropdown-link sidebar-icon-button" onClick={logout}>
                                    Logout
                                </button>

                            </div>
                        )}
                    </button>
                </div>
                <nav className={`sidebar-nav-panel ${sidebar ? "is-open" : "is-closed"}`}>
                    <div className="sidebar-wrap">
                        <button type="button" className="sidebar-nav-icon sidebar-icon-button" onClick={showSidebar}>
                            <AiIcons.AiOutlineClose
                            />
                        </button>
                        {SidebarData.map((item, index) => {
                            return (
                                <SubMenu
                                    item={item}
                                    key={index}
                                />
                            );
                        })}
                    </div>
                </nav>
            </IconContext.Provider>
        </>
    );
};

export default Sidebar;