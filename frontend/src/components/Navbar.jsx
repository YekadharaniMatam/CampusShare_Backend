import {
    Link,
    useNavigate
} from "react-router-dom";


import {
    FaUserCircle,
    FaSignOutAlt,
    FaBell
} from "react-icons/fa";


import "../styles/Navbar.css";



function Navbar(){


const navigate = useNavigate();


const name =
localStorage.getItem("fullName");





const logout=()=>{


localStorage.removeItem("token");

localStorage.removeItem("fullName");

localStorage.removeItem("email");


navigate("/login");


};







return(


<nav className="top-navbar">





<div className="navbar-logo">


<Link to="/dashboard">


📚 CampusShare


</Link>


<p>

Campus sharing platform

</p>


</div>







<div className="nav-actions">





<button

className="notification-btn"

onClick={()=>navigate("/notifications")}

>


<FaBell/>


</button>







<div

className="profile-pill"

onClick={()=>navigate("/profile")}

>


<FaUserCircle/>


<span>

{name}

</span>


</div>







<button

className="logout-btn"

onClick={logout}

>


<FaSignOutAlt/>


Logout


</button>





</div>






</nav>


);


}


export default Navbar;