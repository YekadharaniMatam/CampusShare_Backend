import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaSearch,
  FaPlus,
  FaBox,
  FaBell,
  FaHistory,
  FaUser,
  FaInbox,
  FaGraduationCap
} from "react-icons/fa";

import "../styles/Sidebar.css";

function Sidebar() {

    const menuItems = [

        {
            path:"/dashboard",
            icon:<FaHome/>,
            label:"Dashboard"
        },

        {
            path:"/browse",
            icon:<FaSearch/>,
            label:"Browse Items"
        },

        {
            path:"/add-item",
            icon:<FaPlus/>,
            label:"Add Item"
        },

        {
            path:"/my-items",
            icon:<FaBox/>,
            label:"My Items"
        },

        {
            path:"/my-requests",
            icon:<FaHistory/>,
            label:"My Requests"
        },

        {
            path:"/received-requests",
            icon:<FaInbox/>,
            label:"Received"
        },

        {
            path:"/history",
            icon:<FaHistory/>,
            label:"History"
        },

        {
            path:"/notifications",
            icon:<FaBell/>,
            label:"Notifications"
        },

        {
            path:"/profile",
            icon:<FaUser/>,
            label:"Profile"
        }

    ];



    return (

        <aside className="sidebar">

            <div className="sidebar-logo">

                <FaGraduationCap className="logo-icon"/>

                <div>

                    <h3>CampusShare</h3>

                    <span>Campus Marketplace</span>

                </div>

            </div>



            <div className="menu">

                {

                    menuItems.map((item)=>(

                        <NavLink

                            key={item.path}

                            to={item.path}

                            className={({isActive})=>

                                isActive
                                    ? "menu-item active"
                                    : "menu-item"
                            }

                        >

                            {item.icon}

                            <span>{item.label}</span>

                        </NavLink>

                    ))

                }

            </div>

        </aside>

    );

}

export default Sidebar;