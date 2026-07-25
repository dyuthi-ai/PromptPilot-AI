import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";
import "./Login.css";

function ChangePassword() {

  const email = localStorage.getItem("user");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const handleChangePassword = async () => {

  if (!currentPassword || !newPassword || !confirmPassword) {
    toast.error("Please fill all fields");
    return;
  }

  if (newPassword !== confirmPassword) {
    toast.error("Passwords do not match");
    return;
  }

  try {

    const response = await axios.post(
      "https://prompt-pilot-ai-backend.onrender.com",
      {
        email,
        currentPassword,
        newPassword
      }
    );

    toast.success(response.data.message);

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");

    setTimeout(() => {
      localStorage.removeItem("user");
      window.location.href = "/";
    }, 1500);

  } catch (error) {

    if (error.response) {
      toast.error(error.response.data.error);
    } else {
      toast.error("Something went wrong");
    }

  }

};
return (
  <div className="login-page">

    <motion.div
      className="robot"
      animate={{ y: [0, -25, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      🤖
    </motion.div>

    <motion.div
      className="login-card"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >

      <h1>Change Password</h1>

      <h3>Secure your PromptPilot AI account 🔐</h3>

      {/* Current Password */}

      <div className="password-container">

        <input
          type={showCurrent ? "text" : "password"}
          placeholder="Current Password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
        />

        <span
          className="eye-icon"
          onClick={() => setShowCurrent(!showCurrent)}
        >
          {showCurrent ? <FaEyeSlash /> : <FaEye />}
        </span>

      </div>

      {/* New Password */}

      <div className="password-container">

        <input
          type={showNew ? "text" : "password"}
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <span
          className="eye-icon"
          onClick={() => setShowNew(!showNew)}
        >
          {showNew ? <FaEyeSlash /> : <FaEye />}
        </span>

      </div>

      {/* Confirm Password */}

      <div className="password-container">

        <input
          type={showConfirm ? "text" : "password"}
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <span
          className="eye-icon"
          onClick={() => setShowConfirm(!showConfirm)}
        >
          {showConfirm ? <FaEyeSlash /> : <FaEye />}
        </span>

      </div>

      <button onClick={handleChangePassword}>
        🔒 Update Password
      </button>

      <button
        className="signup"
        onClick={() => window.location.href = "/"}
      >
        ← Back to Login
      </button>

    </motion.div>

  </div>
);
}

export default ChangePassword;