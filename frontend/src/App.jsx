import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import RoleSelect from "./pages/RoleSelect/RoleSelect";
import StudentLogin from "./pages/StudentLogin/StudentLogin";
import TeacherLogin from "./pages/TeacherLogin/TeacherLogin";
import StudentFeedback from "./pages/StudentFeedBack/StudentFeedback";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import StudentNavbar from "./components/StudentNavbar";

function App() {
  const location = useLocation();

  // ✅ Navbar ONLY on feedback page
  const showStudentNavbar = location.pathname === "/student/feedback";

  return (
    <>
      {showStudentNavbar && <StudentNavbar />}

      <Routes>
        <Route path="/" element={<RoleSelect />} />
        <Route path="/student/login" element={<StudentLogin />} />
        <Route path="/teacher/login" element={<TeacherLogin />} />
        <Route path="/student/feedback" element={<StudentFeedback />} />
        <Route path="/teacher/dashboard" element={<AdminDashboard />} />
      </Routes>
    </>
  );
}

export default App;
