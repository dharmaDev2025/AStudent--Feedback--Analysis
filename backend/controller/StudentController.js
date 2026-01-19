import Student from "../models/Student.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Register
export const registerStudent = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if student exists
    const existing = await Student.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already exists" });

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    const student = await Student.create({ name, email, password: hashed });
    res.json({ success: true, message: "Student registered successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Login
export const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email });
    if (!student) return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, student.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    // JWT token
    const token = jwt.sign({ id: student._id, name: student.name }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ success: true, token, student });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
