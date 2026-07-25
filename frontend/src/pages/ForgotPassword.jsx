import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function ForgotPassword() {

  const [email, setEmail] = useState("");

  const handleReset = async () => {

    try {

      await axios.post("https://prompt-pilot-ai-backend.onrender.com", {
        email,
      });

      toast.success("Reset link sent!");

    } catch {

      toast.error("Unable to send reset link.");

    }

  };

  return (

    <div className="login-page">

      <div className="login-card">

        <h1>Forgot Password</h1>

        <h3>We'll help you recover your account.</h3>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <button onClick={handleReset}>
          Send Reset Link
        </button>

      </div>

    </div>

  );

}

export default ForgotPassword;