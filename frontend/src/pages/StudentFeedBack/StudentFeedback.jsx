import React, { useState } from "react";
import axios from "axios";
import "./StudentFeedback.css";

const StudentFeedback = ({ teacherName }) => {
  const [studentName, setStudentName] = useState(""); // student enters their name
  const [studentClass, setStudentClass] = useState("");
  const [branch, setBranch] = useState("");
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare feedback data for backend
    const feedbackData = {
      studentName: studentName, // now correctly stores student name
      feedbackText: feedback,
    };

    try {
      const res = await axios.post(
        "http://localhost:4000/api/feedback/add",
        feedbackData
      );

      if (res.data.success) {
        setSubmitted(true);
        setStudentName("");
        setStudentClass("");
        setBranch("");
        setFeedback("");
        setError("");
      }
    } catch (err) {
      console.error("Feedback submission error:", err);
      setError("Failed to submit feedback. Please try again.");
    }
  };

  return (
    <div className="feedback-container">
      <form className="feedback-form" onSubmit={handleSubmit}>
        <h2>Feedback Form</h2>
      

        <label>Student Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          required
        />

        <label>Class</label>
        <input
          type="text"
          placeholder="Enter your class"
          value={studentClass}
          onChange={(e) => setStudentClass(e.target.value)}
          required
        />

        <label>Branch</label>
        <input
          type="text"
          placeholder="Enter your branch"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          required
        />

        <label>Feedback</label>
        <textarea
          placeholder="Write your feedback here..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          rows="5"
          required
        ></textarea>

        <button type="submit">Submit Feedback</button>

        {submitted && (
          <p className="success-msg">Feedback submitted successfully!</p>
        )}
        {error && <p className="error-msg">{error}</p>}
      </form>
    </div>
  );
};

export default StudentFeedback;
