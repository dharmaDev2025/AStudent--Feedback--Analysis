import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TeacherLogin.css";

const TeacherLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const ADMIN_EMAIL = "dharmendrabehera680@gmail.com";
  const ADMIN_PASSWORD = "behera";

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setError("");
      alert("Welcome Dharmendra Behera (Admin)");
      navigate("/teacher/dashboard");
    } else {
      setError("Invalid Admin Email or Password");
    }
  };

  return (
    <div className="teacher-container">
      <form className="teacher-form" onSubmit={handleLogin}>
        <h2>Admin / Teacher Login</h2>

        {error && <p className="error">{error}</p>}

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default TeacherLogin;
