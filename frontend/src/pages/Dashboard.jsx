import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaBox,
    FaHandHolding,
    FaUpload,
    FaBell,
    FaSearch
} from "react-icons/fa";


import { getAllItems, getMyItems } from "../services/itemService";
import { getNotifications } from "../services/notificationService";
import { getBorrowHistory } from "../services/borrowService";

import "../styles/Dashboard.css";


function Dashboard() {


    const navigate = useNavigate();

    const name = localStorage.getItem("fullName");


    const [totalItems,setTotalItems] = useState(0);
    const [myItems,setMyItems] = useState(0);
    const [borrowed,setBorrowed] = useState(0);
    const [notifications,setNotifications] = useState(0);



    useEffect(()=>{

        loadDashboard();

    },[]);



    const loadDashboard = async()=>{


        try{


            const itemsResponse = await getAllItems();

            setTotalItems(itemsResponse.length);



            const myItemsResponse = await getMyItems();

            setMyItems(myItemsResponse.length);



            const notificationResponse = await getNotifications();

            setNotifications(notificationResponse.length);



            const historyResponse = await getBorrowHistory();

            setBorrowed(historyResponse.length);



        }

        catch(error){

            console.log(
                "Dashboard loading error",
                error
            );

        }


    };



    return (

        <div className="dashboard">


            {/* Welcome Section */}

            <div className="welcome-banner">


                <div>

                    <h2>
                        👋 Welcome back, {name}
                    </h2>


                    <p>
                        Share smarter. Borrow faster.
                    </p>


                </div>



                <button

                    className="hero-btn"

                    onClick={()=>navigate("/add-item")}

                >

                    + Add Item

                </button>


            </div>





            {/* Statistics */}


            <div className="stats-grid">


                <div className="stat-card blue">

                    <div>

                        <p>Total Items</p>

                        <h2>{totalItems}</h2>

                    </div>


                    <FaBox className="stat-icon"/>


                </div>





                <div className="stat-card green">

                    <div>

                        <p>Borrowed</p>

                        <h2>{borrowed}</h2>

                    </div>


                    <FaHandHolding className="stat-icon"/>


                </div>





                <div className="stat-card orange">

                    <div>

                        <p>My Items</p>

                        <h2>{myItems}</h2>

                    </div>


                    <FaUpload className="stat-icon"/>


                </div>





                <div className="stat-card red">

                    <div>

                        <p>Notifications</p>

                        <h2>{notifications}</h2>

                    </div>


                    <FaBell className="stat-icon"/>


                </div>


            </div>







            {/* Quick Actions */}


            <h3 className="section-title">

                Quick Actions

            </h3>



            <div className="quick-grid">



                <div

                    className="quick-card"

                    onClick={()=>navigate("/browse")}

                >

                    <FaSearch/>


                    <h5>
                        Browse Items
                    </h5>


                    <p>
                        Discover items shared by students
                    </p>


                </div>






                <div

                    className="quick-card"

                    onClick={()=>navigate("/add-item")}

                >

                    <FaUpload/>


                    <h5>
                        Add Item
                    </h5>


                    <p>
                        Share your belongings
                    </p>


                </div>






                <div

                    className="quick-card"

                    onClick={()=>navigate("/my-items")}

                >

                    <FaBox/>


                    <h5>
                        My Items
                    </h5>


                    <p>
                        Manage your uploads
                    </p>


                </div>



            </div>




        </div>

    );

}


export default Dashboard;