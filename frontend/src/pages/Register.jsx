import { useState } from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";


import {
    FaEye,
    FaEyeSlash,
    FaBookOpen
} from "react-icons/fa";


import {
    toast
} from "react-toastify";


import {
    registerUser
} from "../services/authService";


import "../styles/Register.css";



function Register(){


const navigate = useNavigate();



const [fullName,setFullName]=useState("");

const [email,setEmail]=useState("");

const [password,setPassword]=useState("");

const [showPassword,setShowPassword]=useState(false);

const [loading,setLoading]=useState(false);







const handleRegister=async(e)=>{


e.preventDefault();



if(!fullName || !email || !password){

toast.error(
"Please fill all fields"
);

return;

}






try{


setLoading(true);



await registerUser({

fullName,
email,
password

});



toast.success(
"Registration Successful 🎉"
);



setTimeout(()=>{

navigate("/login");

},1000);



}

catch(error){

toast.error(
"Registration Failed"
);

}


finally{

setLoading(false);

}


};








return(



<div className="register-page">






<div className="register-brand">


<FaBookOpen/>


<h1>
CampusShare
</h1>


<p>

Join your campus community.

<br/>

Share resources.
<br/>

Help others.

</p>


</div>







<div className="register-card">


<h2>

Create Account 🚀

</h2>



<p className="register-sub">

Start sharing today

</p>






<form onSubmit={handleRegister}>


<div className="input-box">


<label>

Full Name

</label>


<input

type="text"

placeholder="Enter your full name"

value={fullName}

onChange={
e=>setFullName(e.target.value)
}

/>


</div>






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


placeholder="Create password"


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

className="register-btn"

disabled={loading}

>


{

loading

?

"Creating Account..."

:

"Register"

}


</button>




</form>








<p className="login-text">


Already have an account?


<Link to="/login">

Login

</Link>


</p>




</div>






</div>



);


}


export default Register;