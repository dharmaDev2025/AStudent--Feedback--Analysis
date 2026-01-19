import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/feedback/all");
      setFeedbacks(res.data.data);
    } catch (error) {
      console.error("Error fetching feedback:", error);
    }
  };

  return (
    <div className="admin-container">
      <h2>Admin Feedback Panel</h2>

      {feedbacks.length === 0 ? (
        <p>No feedback available</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Feedback</th>
              <th>Sentiment</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {feedbacks.map((item) => (
              <tr key={item._id}>
                <td>{item.studentName}</td>
                <td>{item.feedbackText}</td>
                <td className={item.sentiment.toLowerCase()}>
                  {item.sentiment}
                </td>
                <td>{new Date(item.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminDashboard;
