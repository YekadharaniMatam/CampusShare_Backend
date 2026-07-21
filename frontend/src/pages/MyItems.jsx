import { useEffect, useState } from "react";

import {
    FaBox,
    FaCheckCircle,
    FaTimesCircle
} from "react-icons/fa";


import { getMyItems } from "../services/itemService";

import "../styles/MyItems.css";



function MyItems(){


    const [items,setItems] = useState([]);

    const [loading,setLoading] = useState(true);




    useEffect(()=>{

        fetchMyItems();

    },[]);





    const fetchMyItems = async()=>{


        try{


            const data = await getMyItems();

            setItems(data);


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

                Loading items...

            </div>

        );

    }






    return (


        <div className="my-items-page">



            <div className="page-header">


                <h1>

                    📦 My Items

                </h1>


                <p>

                    Manage the items you shared with campus

                </p>


            </div>







            {


            items.length===0 ?


            (

                <div className="empty-items">


                    <FaBox/>


                    <h3>

                        No items uploaded yet

                    </h3>


                    <p>

                        Start sharing something useful!

                    </p>


                </div>


            )


            :


            (



            <div className="my-items-grid">



            {


            items.map((item)=>(



                <div

                className="my-item-card"

                key={item.id}

                >





                    <div className="my-item-image">

                        📦

                    </div>







                    <div className="my-item-content">


                        <h2>

                            {item.title}

                        </h2>





                        <span className="category-tag">

                            {item.category}

                        </span>






                        <p>

                            {item.description}

                        </p>






                        <div className="condition">


                            Condition:

                            <b>

                                {item.condition}

                            </b>


                        </div>







                        {


                        item.available

                        ?

                        (

                        <div className="available-status">


                            <FaCheckCircle/>

                            Available


                        </div>


                        )


                        :


                        (

                        <div className="borrowed-status">


                            <FaTimesCircle/>

                            Borrowed


                        </div>


                        )


                        }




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


export default MyItems;