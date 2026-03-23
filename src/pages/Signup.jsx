import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Auth.css";
import { signup } from "../services/AuthService";

export default function Signup() {

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const validate = () => {
    let err = {};

    if (!firstName) {
      err.firstName = "First Name is required";
    }

    if (!lastName) {
      err.lastName = "Last Name is required";
    }

    if (!emailId) {
      err.emailId = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(emailId)) {
      err.emailId = "Invalid email format";
    }

    if (!password) {
      err.password = "Password is required";
    } else if (password.length < 6) {
      err.password = "Minimum 6 characters required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSignup = async () => {

    if (!validate()) return;
    const payload = {
      firstName,
      lastName,
      emailId,
      password
    };

    try{
    const res = await signup(payload);

    if (res.success) {
      alert("Signup successful");
      navigate("/");
    } else {
      setErrors({ message: res.message });
    }
    } catch {
      setErrors({ message: "Something went wrong. Please try again." });
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-left">
        <h2>Create Account</h2>
        {errors.message && <span className="error">{errors.message}</span>}
        {/* FIRST NAME */}
        <input
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={e => setFirstName(e.target.value)}
        />
        {errors.firstName && <span className="error">{errors.firstName}</span>}

        {/* LAST NAME */}
        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={e => setLastName(e.target.value)}
        />
        {errors.lastName && <span className="error">{errors.lastName}</span>}

        {/* EMAIL */}
        <input
          type="emailId"
          placeholder="Email ID"
          value={emailId}
          onChange={e => setEmail(e.target.value)}
        />
        {errors.emailId && <span className="error">{errors.emailId}</span>}

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        {errors.password && <span className="error">{errors.password}</span>}

        <button onClick={handleSignup}>Sign up</button>
      </div>

      <div className="auth-right">
        <div className="auth-right-content">
          <h1>Get Started</h1>
          <p>Already have an account?</p>
          <button onClick={() => navigate("/")}>Log in</button>
        </div>
      </div>

    </div>
  );
}