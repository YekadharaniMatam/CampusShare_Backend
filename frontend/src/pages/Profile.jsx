import { useEffect, useState } from "react";

import {
    FaUser,
    FaEnvelope,
    FaCalendar
} from "react-icons/fa";


import api from "../services/api";

import "../styles/Profile.css";



function Profile(){


    const [profile,setProfile] = useState(null);

    const [loading,setLoading] = useState(true);




    useEffect(()=>{

        fetchProfile();

    },[]);






    const fetchProfile = async()=>{


        try{


            const response = await api.get(
                "/user/profile"
            );


            setProfile(response.data);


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

                Loading profile...

            </div>

        );

    }







    if(!profile){

        return (

            <h2>

                Unable to load profile

            </h2>

        );

    }






    return (


        <div className="profile-page">





            <div className="profile-card">





                <div className="profile-avatar">


                    <FaUser/>


                </div>






                <h1>

                    {profile.fullName}

                </h1>




                <p className="member-text">

                    CampusShare Member

                </p>







                <div className="profile-details">





                    <div className="profile-row">


                        <FaUser/>


                        <div>

                            <span>

                                Full Name

                            </span>


                            <strong>

                                {profile.fullName}

                            </strong>


                        </div>


                    </div>








                    <div className="profile-row">


                        <FaEnvelope/>


                        <div>

                            <span>

                                Email

                            </span>


                            <strong>

                                {profile.email}

                            </strong>


                        </div>


                    </div>








                    <div className="profile-row">


                        <FaCalendar/>


                        <div>

                            <span>

                                Member Since

                            </span>


                            <strong>


                            {

                            new Date(
                                profile.createdAt
                            )
                            .toLocaleDateString()


                            }


                            </strong>


                        </div>


                    </div>





                </div>





            </div>




        </div>


    );

}


export default Profile;