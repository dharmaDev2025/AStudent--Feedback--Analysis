import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: true,
      trim: true,
    },
    feedbackText: {
      type: String,
      required: true,
      trim: true,
    },
    sentiment: {
      type: String,
      enum: ["Positive", "Neutral", "Negative"],
      required: true,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt automatically
  }
);

const Feedback = mongoose.model("Feedback", feedbackSchema);

export default Feedback;
