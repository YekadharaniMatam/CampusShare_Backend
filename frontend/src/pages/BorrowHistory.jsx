import { useEffect, useState } from "react";


import {
    FaBook,
    FaCheckCircle,
    FaCalendar
} from "react-icons/fa";


import { getBorrowHistory } from "../services/borrowRequestService";


import "../styles/BorrowHistory.css";



function BorrowHistory(){


    const [history,setHistory] = useState([]);

    const [loading,setLoading] = useState(true);





    useEffect(()=>{

        fetchHistory();

    },[]);






    const fetchHistory = async()=>{


        try{


            const data = await getBorrowHistory();

            setHistory(data);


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

                Loading history...

            </div>

        );

    }






    return (



        <div className="history-page">





            <div className="page-header">


                <h1>

                    Borrow History 📚

                </h1>


                <p>

                    Track your previous borrowing activities

                </p>


            </div>







            {


            history.length===0 ?


            (

                <div className="empty-history">


                    <FaBook/>


                    <h3>

                        No Borrow History

                    </h3>


                    <p>

                        Your completed borrow activities will appear here

                    </p>


                </div>


            )


            :



            (

            <div className="history-grid">


            {


            history.map((item)=>(



                <div

                className="history-card"

                key={item.id}

                >





                    <div className="history-icon">


                        <FaBook/>


                    </div>






                    <div className="history-content">


                        <h2>

                            {item.itemName}

                        </h2>





                        <div className="history-status">


                            <FaCheckCircle/>


                            {item.status}


                        </div>







                        <div className="history-date">


                            <FaCalendar/>


                            Returned On:

                            {" "}

                            {

                            new Date(
                                item.requestDate
                            )
                            .toLocaleDateString()


                            }


                        </div>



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


export default BorrowHistory;