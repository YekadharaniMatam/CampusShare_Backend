import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
    FaUser,
    FaTag,
    FaCheckCircle,
    FaHandHolding
} from "react-icons/fa";


import { getItemById } from "../services/itemService";
import { createBorrowRequest } from "../services/borrowRequestService";

import "../styles/ItemDetails.css";


function ItemDetails() {


    const { id } = useParams();


    const [item,setItem] = useState(null);

    const [loading,setLoading] = useState(true);




    useEffect(()=>{

        fetchItem();

    },[]);




    const fetchItem = async()=>{


        try{


            const data = await getItemById(id);

            setItem(data);


        }

        catch(error){

            console.log(error);

        }

        finally{

            setLoading(false);

        }

    };





    const handleBorrowRequest = async()=>{


        try{


            await createBorrowRequest(item.id);


            alert(
                "Borrow request sent successfully!"
            );


        }

        catch(error){


            console.log(error);


            alert(
                "Failed to send request"
            );


        }


    };






    if(loading){

        return (

            <div className="loading">

                Loading item details...

            </div>

        );

    }





    return (


        <div className="details-container">



            <div className="details-card">



                <div className="details-image">

                    📦

                </div>





                <div className="details-content">



                    <h1>

                        {item.title}

                    </h1>





                    <div className="badges">


                        <span>

                            <FaTag/>

                            {item.category}

                        </span>


                        <span className="available-badge">

                            <FaCheckCircle/>

                            Available

                        </span>


                    </div>







                    <p className="description">

                        {item.description}

                    </p>







                    <div className="info-box">


                        <div>

                            <FaUser/>

                            <p>

                                Owner

                                <strong>

                                    {item.ownerName}

                                </strong>

                            </p>

                        </div>





                        <div>

                            <FaHandHolding/>

                            <p>

                                Condition

                                <strong>

                                    {item.condition}

                                </strong>

                            </p>

                        </div>


                    </div>







                    <button

                        className="borrow-btn"

                        onClick={handleBorrowRequest}

                    >

                        Request Borrow

                    </button>



                </div>


            </div>



        </div>


    );

}


export default ItemDetails;