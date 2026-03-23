import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";
import { login } from "../services/AuthService";

export default function Login() {

  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const validate = () => {
    let err = {};

    if (!emailId) {
      err.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(emailId)) {
      err.email = "Invalid email format";
    }

    if (!password) {
      err.password = "Password is required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };



  const handleLogin = async () => {
    if (!validate()) return;
    setErrors({});
    setLoading(true);
    try {
      const res = await login(emailId, password);
      if (res.success) {
        navigate("/dashboard");
      } else {
        setErrors({ form: res.message });
      }
    } catch {
      setErrors({ form: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-left">
        <h2>Log in</h2>
        {errors.form && <span className="error">{errors.form}</span>}
        <input
          type="email"
          placeholder="Email"
          value={emailId}
          onChange={e => setEmailId(e.target.value)}
        />
        {errors.email && <span className="error">{errors.email}</span>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        {errors.password && <span className="error">{errors.password}</span>}

        <div className="forgot-password">
          <span onClick={() => navigate("/forgot-password")}>
            Forgot Password?
          </span>
        </div>

        <button onClick={handleLogin} disabled={loading}>
          {loading ? "Logging in..." : "Log in"}
        </button>
      </div>

      <div className="auth-right">
        <div className="auth-right-content">
          <h1>Welcome To <i className="loginPru">Pru</i><span className="loginPru360">360</span></h1>
          <p>Please login to continue</p>
          <button onClick={() => navigate("/signup")}>Sign up</button>
        </div>
      </div>

    </div>
  );
}