import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";

import {
    FaEye,
    FaEyeSlash,
    FaBookOpen
} from "react-icons/fa";


import { toast } from "react-toastify";

import { loginUser } from "../services/authService";

import "../styles/Login.css";



function Login(){


const navigate = useNavigate();



const [email,setEmail]=useState("");

const [password,setPassword]=useState("");

const [showPassword,setShowPassword]=useState(false);

const [loading,setLoading]=useState(false);





const handleLogin=async(e)=>{


e.preventDefault();



if(!email || !password){

toast.error(
"Please enter email and password"
);

return;

}





try{


setLoading(true);



const response =
await loginUser({

email,
password

});



localStorage.setItem(
"token",
response.token
);



localStorage.setItem(
"fullName",
response.fullName
);



localStorage.setItem(
"email",
response.email
);



toast.success(
"Login Successful"
);



setTimeout(()=>{

navigate("/dashboard");

},1000);



}

catch(error){

toast.error(
"Invalid Email or Password"
);

}

finally{

setLoading(false);

}


};







return(


<div className="login-page">





<div className="login-brand">


<FaBookOpen/>


<h1>
CampusShare
</h1>


<p>
Share resources.
<br/>
Build community.
<br/>
Grow together.
</p>


</div>







<div className="login-card">


<h2>

Welcome Back 👋

</h2>



<p className="login-sub">

Login to continue sharing

</p>





<form onSubmit={handleLogin}>



<div className="input-box">


<label>
Email
</label>


<input

type="email"

placeholder="Enter your email"

value={email}

onChange={
e=>setEmail(e.target.value)
}

/>


</div>






<div className="input-box">


<label>
Password
</label>



<div className="password-box">


<input

type={
showPassword
?
"text"
:
"password"
}


placeholder="Enter password"


value={password}


onChange={
e=>setPassword(e.target.value)
}


/>



<span

onClick={()=>
setShowPassword(!showPassword)
}

>


{

showPassword
?
<FaEyeSlash/>
:
<FaEye/>

}


</span>



</div>


</div>






<button

className="login-btn"

disabled={loading}

>


{

loading
?
"Logging in..."
:
"Login"

}


</button>




</form>






<p className="register-text">

Don't have an account?


<Link to="/register">

Register

</Link>


</p>



</div>





</div>


);


}


export default Login;