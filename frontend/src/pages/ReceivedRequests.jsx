import { useEffect, useState } from "react";

import {
    getReceivedRequests,
    acceptRequest,
    rejectRequest
} from "../services/borrowRequestService";


import {
    FaUser,
    FaEnvelope,
    FaCheck,
    FaTimes,
    FaClock
} from "react-icons/fa";


import "../styles/ReceivedRequests.css";



function ReceivedRequests(){


    const [requests,setRequests] = useState([]);

    const [loading,setLoading] = useState(true);




    useEffect(()=>{

        fetchRequests();

    },[]);





    const fetchRequests = async()=>{


        try{


            const data = await getReceivedRequests();

            setRequests(data);


        }

        catch(error){

            console.log(error);

        }

        finally{

            setLoading(false);

        }


    };






    const handleAccept = async(id)=>{


        try{

            await acceptRequest(id);

            alert("Request Accepted");

            fetchRequests();

        }

        catch(error){

            console.log(error);

        }

    };







    const handleReject = async(id)=>{


        try{

            await rejectRequest(id);

            alert("Request Rejected");

            fetchRequests();


        }

        catch(error){

            console.log(error);

        }

    };








    if(loading){

        return (

            <div className="loading">

                Loading requests...

            </div>

        );

    }







    return(


        <div className="received-page">


            <div className="page-header">


                <h1>
                    Received Requests 📩
                </h1>


                <p>
                    Manage borrow requests for your items
                </p>


            </div>





            {

            requests.length===0 ?


            (

                <div className="empty-request">

                    No requests found

                </div>


            )


            :


            (

            <div className="received-grid">


            {

            requests.map((request)=>(


                <div

                className="received-card"

                key={request.id}

                >



                    <h2>

                        {request.itemName}

                    </h2>





                    <div className="info-row">


                        <FaUser/>

                        <span>

                            {request.borrowerName}

                        </span>


                    </div>






                    <div className="info-row">


                        <FaEnvelope/>

                        <span>

                            {request.borrowerEmail}

                        </span>


                    </div>







                    <div className="request-status">


                        <FaClock/>

                        {request.status}


                    </div>








                    {

                    request.status==="PENDING" &&


                    <div className="action-buttons">


                        <button

                        className="accept-btn"

                        onClick={()=>
                            handleAccept(request.id)
                        }

                        >

                            <FaCheck/>

                            Accept

                        </button>





                        <button

                        className="reject-btn"

                        onClick={()=>
                            handleReject(request.id)
                        }

                        >

                            <FaTimes/>

                            Reject

                        </button>



                    </div>


                    }



                </div>


            ))

            }


            </div>


            )

            }



        </div>

    );

}


export default ReceivedRequests;