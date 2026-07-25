import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "./Login.css";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
function Login(){

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const [showPassword, setShowPassword] = useState(false);
const navigate = useNavigate();
const handleLogin = async()=>{

try{
const response = await axios.post(
"https://prompt-pilot-ai-backend.onrender.com/login",
{
email,
password
}
);


if(response.data.message==="Login successful"){

localStorage.setItem(
"user",
response.data.user
);

window.location.href="/dashboard";

}


alert(response.data.message);

}
catch (error) {

  toast.error(
    error.response?.data?.error || "Login Failed"
  );

}

};


return (

<div className="login-page">


<motion.div
className="stars"
animate={{
opacity:[0.5,1,0.5]
}}
transition={{
duration:3,
repeat:Infinity
}}
></motion.div>



<motion.div
className="robot"
animate={{
y:[0,-25,0],
rotate:[0,5,-5,0]
}}
transition={{
duration:3,
repeat:Infinity
}}
>

🤖

</motion.div>



<motion.div
className="login-card"

initial={{
opacity:0,
scale:0.8
}}

animate={{
opacity:1,
scale:1
}}

transition={{
duration:0.6
}}

>


<h1>
Prompt Pilot AI
</h1>


<h3>
Your Intelligent AI Co-Pilot 🚀
</h3>


<input
type="email"
placeholder="Enter your email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>




<div className="password-box">

  <input
    type={showPassword ? "text" : "password"}
    placeholder="Enter password"
    value={password}
    onChange={(e)=>setPassword(e.target.value)}
  />

  <span
    className="eye-icon"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </span>

</div>
<div className="auth-links">

  <span
    onClick={() => navigate("/forgot-password")}
  >
    Forgot Password?
  </span>

</div>


<button onClick={handleLogin}>
🚀 Launch AI
</button>


<button 
className="signup"
onClick={() => navigate("/signup")}
>
Create Account
</button>


</motion.div>


</div>

)
}


export default Login;