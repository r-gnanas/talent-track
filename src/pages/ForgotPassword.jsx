import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";
import { resetPassword } from "../services/AuthServiceLocal";

export default function ForgotPassword() {

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleReset = () => {
    const res = resetPassword(email, newPassword);

    if (res.success) {
      setMessage("Password reset successful");
      setTimeout(() => navigate("/"), 1500);
    } else {
      setMessage(res.message);
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-left">
        <h2>Reset Password</h2>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={e => setNewPassword(e.target.value)}
        />

        <button onClick={handleReset}>Reset Password</button>

        {message && <span className="info-msg">{message}</span>}
      </div>

      <div className="auth-right">
        <div className="auth-right-content">
          <h1>Password Help</h1>
          <p>Remember your password?</p>
          <button onClick={() => navigate("/")}>Back to Login</button>
        </div>
      </div>

    </div>
  );
}