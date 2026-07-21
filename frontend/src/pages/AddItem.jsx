import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
    FaPlus,
    FaBox
} from "react-icons/fa";


import { addItem } from "../services/itemService";

import "../styles/AddItem.css";



function AddItem() {


    const navigate = useNavigate();



    const [title,setTitle] = useState("");

    const [description,setDescription] = useState("");

    const [category,setCategory] = useState("");

    const [condition,setCondition] = useState("");

    const [loading,setLoading] = useState(false);





    const handleSubmit = async(e)=>{


        e.preventDefault();



        if(
            !title ||
            !description ||
            !category ||
            !condition
        ){

            toast.error(
                "Please fill all fields"
            );

            return;

        }





        try{


            setLoading(true);



            await addItem({

                title,
                description,
                category,
                condition

            });




            toast.success(
                "Item added successfully!"
            );



            setTimeout(()=>{

                navigate("/my-items");

            },1000);



        }

        catch(error){


            console.log(error);


            toast.error(
                "Failed to add item"
            );


        }


        finally{

            setLoading(false);

        }


    };






    return (



        <div className="add-page">





            <div className="add-header">


                <FaBox/>


                <div>

                    <h1>
                        Add New Item
                    </h1>

                    <p>
                        Share useful items with your campus community
                    </p>


                </div>


            </div>







            <form

                className="add-form"

                onSubmit={handleSubmit}

            >





                <div className="form-group">


                    <label>
                        Item Title
                    </label>


                    <input

                    type="text"

                    placeholder="Example: HP Laptop"

                    value={title}

                    onChange={
                        e=>setTitle(e.target.value)
                    }

                    />


                </div>







                <div className="form-group">


                    <label>
                        Description
                    </label>


                    <textarea

                    rows="4"

                    placeholder="Describe your item..."

                    value={description}

                    onChange={
                        e=>setDescription(e.target.value)
                    }

                    />


                </div>







                <div className="form-row">



                    <div className="form-group">


                        <label>
                            Category
                        </label>


                        <select

                        value={category}

                        onChange={
                            e=>setCategory(e.target.value)
                        }

                        >


                            <option value="">
                                Select Category
                            </option>


                            <option value="BOOK">
                                Book
                            </option>


                            <option value="CALCULATOR">
                                Calculator
                            </option>


                            <option value="LAB_EQUIPMENT">
                                Lab Equipment
                            </option>


                            <option value="ELECTRONICS">
                                Electronics
                            </option>


                            <option value="SPORTS">
                                Sports
                            </option>


                            <option value="OTHERS">
                                Others
                            </option>


                        </select>


                    </div>








                    <div className="form-group">


                        <label>
                            Condition
                        </label>


                        <select

                        value={condition}

                        onChange={
                            e=>setCondition(e.target.value)
                        }

                        >


                            <option value="">
                                Select Condition
                            </option>


                            <option value="NEW">
                                New
                            </option>


                            <option value="GOOD">
                                Good
                            </option>


                            <option value="USED">
                                Used
                            </option>


                        </select>


                    </div>



                </div>







                <button

                className="add-btn"

                disabled={loading}

                >

                    <FaPlus/>

                    {
                        loading
                        ?
                        "Adding..."
                        :
                        "Add Item"
                    }


                </button>




            </form>



        </div>


    );

}


export default AddItem;