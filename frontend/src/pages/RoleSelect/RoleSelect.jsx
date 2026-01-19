import React from 'react'
import "./RoleSelect.css"
 import { useNavigate } from "react-router-dom";


const RoleSelect = () => {
    const navigate=useNavigate();
   
    
  return (
    <div>
        <div className="container">
      <h1>AI-Powered Student Feedback System</h1>

      <h3>Select Your Role</h3>

      <div className="role-buttons">
        <button  onClick={() => navigate("/student/login")}>
          Student
        </button>

        <button onClick={()=>navigate("/teacher/login")}  >
          Admin / Teacher
        </button>
      </div>
    </div>
      
    </div>
  )
}

export default RoleSelect
