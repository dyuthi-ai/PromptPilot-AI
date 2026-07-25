import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "./Login.css";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";
function Signup(){

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");
const [showPassword, setShowPassword] = useState(false);

const handleSignup = async () => {
  try {
    const response = await axios.post(
      "https://prompt-pilot-ai-backend.onrender.com/signup",
      {
        email: email,
        password: password
      }
    );

    toast.success(response.data.message);
    window.location.href = "/";

  } catch (error) {
    toast.error("Signup Failed");
  }
};



return(

<div className="login-page">


<motion.div
className="robot"
animate={{
y:[0,-25,0]
}}
transition={{
duration:2,
repeat:Infinity
}}
>
🤖
</motion.div>



<div className="login-card">


<h1>
Join Prompt Pilot AI
</h1>


<h3>
Create your AI journey 🚀
</h3>



<input
type="email"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>



<div className="password-box">

  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />

  <span
    className="eye-icon"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </span>

</div>



<button onClick={handleSignup}>
✨ Create Account
</button>

<div className="auth-links">

  <span>
    Already have an account?
  </span>

  <button
    className="text-btn"
    onClick={() => window.location.href = "/"}
  >
    Login
  </button>

</div>
</div>


</div>

)

}


export default Signup;