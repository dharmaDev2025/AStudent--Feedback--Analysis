import React from 'react'
import { useNavigate } from "react-router-dom";
import "./StudentNavbar.css";
import { FaUserCircle } from "react-icons/fa"; // optional profile icon

const StudentNavbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/student/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <FaUserCircle className="profile-icon" />
        <h3>Student Feedback</h3>
      </div>

      <div className="navbar-right">
        <button className="logout-btn" onClick={logout}>
          Sign Out
        </button>
      </div>
    </nav>
  );
};

export default StudentNavbar;


