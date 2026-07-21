// import { useEffect, useState } from "react";

// import { FaBell } from "react-icons/fa";

// import { getNotifications } from "../services/notificationService";

// import "../styles/Notifications.css";


// function Notifications() {


//     const [notifications, setNotifications] = useState([]);

//     const [loading, setLoading] = useState(true);



//     useEffect(() => {

//         fetchNotifications();

//     }, []);




//     const fetchNotifications = async () => {


//         try {


//             const data = await getNotifications();


//             console.log("Notifications:", data);


//             setNotifications(
//                 Array.isArray(data) ? data : []
//             );


//         }


//         catch(error) {

//             console.log("Notification error:", error);

//         }


//         finally {

//             setLoading(false);

//         }

//     };





//     if(loading) {

//         return (

//             <div className="loading">

//                 Loading notifications...

//             </div>

//         );

//     }





//     return (


//         <div className="notification-page">


//             <div className="page-header">


//                 <h1>

//                     🔔 Notifications

//                 </h1>


//                 <p>

//                     Stay updated with your campus activities

//                 </p>


//             </div>





//             {

//             notifications.length === 0 ?


//             (

//                 <div className="empty-notification">


//                     <FaBell/>


//                     <h3>

//                         No Notifications

//                     </h3>


//                     <p>

//                         You are all caught up!

//                     </p>


//                 </div>

//             )



//             :



//             (

//                 <div className="notification-list">



//                 {

//                 notifications.map((notification,index)=>(


//                     <div

//                     className="notification-card"

//                     key={notification.id || index}

//                     >



//                         <div className="notification-icon">

//                             <FaBell/>

//                         </div>




//                         <div className="notification-content">


//                             <h3>


//                                 {
//                                 notification.title ||
//                                 notification.type ||
//                                 "CampusShare Update"
//                                 }


//                             </h3>




//                             <p>


//                                 {
//                                 notification.message ||
//                                 notification.content ||
//                                 "You have a new notification"
//                                 }


//                             </p>




//                             <small>


//                                 {

//                                 new Date(

//                                     notification.createdAt ||
//                                     notification.date

//                                 )

//                                 .toLocaleString()


//                                 }


//                             </small>



//                         </div>



//                     </div>



//                 ))

//                 }



//                 </div>


//             )


//             }



//         </div>


//     );

// }

// export default Notifications;


import { useEffect, useState } from "react";

import {
    FaBell
} from "react-icons/fa";

import { getNotifications } from "../services/notificationService";

import "../styles/Notifications.css";


function Notifications(){


    const [notifications,setNotifications] = useState([]);

    const [loading,setLoading] = useState(true);




    useEffect(()=>{

        fetchNotifications();

    },[]);





    const fetchNotifications = async()=>{


        try{


            const data = await getNotifications();

            setNotifications(data);


        }

        catch(error){

            console.log(error);

        }

        finally{

            setLoading(false);

        }


    };







    if(loading){

        return (

            <div className="loading">

                Loading notifications...

            </div>

        );

    }







    return (


        <div className="notification-page">





            <div className="page-header">


                <h1>

                    🔔 Notifications

                </h1>


                <p>

                    Stay updated with your campus activities

                </p>


            </div>








            {


            notifications.length===0 ?


            (

                <div className="empty-notification">


                    <FaBell/>


                    <h3>

                        No Notifications

                    </h3>


                    <p>

                        You are all caught up!

                    </p>


                </div>

            )


            :



            (

            <div className="notification-list">


            {


            notifications.map((notification,index)=>(



                <div

                className="notification-card"

                key={notification.id || index}

                >




                    <div className="notification-icon">

                        <FaBell/>

                    </div>






                    <div className="notification-content">



                        <h3>


                        {

                        notification.message.includes("approved")

                        ?

                        "Request Approved 🎉"


                        :

                        notification.message.includes("rejected")

                        ?

                        "Request Rejected ❌"


                        :

                        "Request Pending 📚"

                        }


                        </h3>





                        <p>

                            {notification.message}

                        </p>






                        <small>


                        {

                        new Date(

                            notification.createdAt ||

                            notification.date

                        )

                        .toLocaleString()


                        }


                        </small>



                    </div>




                </div>



            ))


            }


            </div>


            )



            }



        </div>


    );

}


export default Notifications;