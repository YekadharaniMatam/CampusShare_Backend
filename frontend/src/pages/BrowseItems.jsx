import { useEffect, useState } from "react";
import { getAvailableItems } from "../services/itemService";
import "../styles/BrowseItems.css";
import { useNavigate } from "react-router-dom";

import {
    FaSearch,
    FaBoxOpen,
    FaUser
} from "react-icons/fa";


function BrowseItems() {


const [items,setItems] = useState([]);

const [search,setSearch] = useState("");

const [loading,setLoading] = useState(true);

    const navigate = useNavigate();



    useEffect(()=>{

        fetchItems();

    },[]);




    const fetchItems = async()=>{


        try{


            const data = await getAvailableItems();

            setItems(data);


        }

        catch(error){

            console.log(
                "Error fetching items",
                error
            );

        }

        finally{

            setLoading(false);

        }


    };




const filteredItems = items.filter((item)=>{

    return (
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase())
    );

});
    if(loading){

        return (

            <div className="loading">

                Loading items...

            </div>

        );

    }





    return (


        <div className="browse-container">



            <div className="browse-header">


                <div>

                    <h1>
                        Browse Items 📚
                    </h1>


                    <p>
                        Discover useful items shared by your campus community
                    </p>

                </div>



                <div className="search-box">

                    <FaSearch/>

                    <input

    placeholder="Search items..."

    value={search}

    onChange={(e)=>setSearch(e.target.value)}

/>


                </div>


            </div>






            {

            filteredItems.length === 0 ?


            (

                <div className="empty-state">

                    <FaBoxOpen/>

                    <h3>
                        No items available
                    </h3>

                    <p>
                        Be the first person to share something!
                    </p>


                </div>


            )


            :


            (


            <div className="item-grid">


            {

            filteredItems.map((item)=>(


                <div

                className="item-card"

                key={item.id}

                onClick={()=>navigate(`/item/${item.id}`)}

                >



                    <div className="item-image">

                        📦

                    </div>





                    <div className="item-content">


                        <h2>

                            {item.title}

                        </h2>




                        <span className="category">

                            {item.category}

                        </span>





                        <p className="description">

                            {item.description}

                        </p>






                        <div className="owner">


                            <FaUser/>

                            {item.ownerName}


                        </div>






                        <div className="bottom">


                            <span className="available">

                                🟢 Available

                            </span>



                            <span className="details">

                                View →

                            </span>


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


export default BrowseItems;