import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import feedbackRoute from "./routes/StudentFeedbackroute.js";
import studentRoute from "./routes/StudentRoute.js";


dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect MongoDB
connectDB();

// Routes
app.use("/api/feedback", feedbackRoute); // <-- mount router properly
app.use("/api/student", studentRoute);

// Test API
app.get("/", (req, res) => {
  res.send("API working");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
