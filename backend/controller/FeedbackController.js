import Feedback from "../models/Feedback.js";
import Sentiment from "sentiment";

const sentimentAnalyzer = new Sentiment();

export const createFeedback = async (req, res) => {
  try {
    const { studentName, feedbackText } = req.body;

    // Analyze sentiment
    const result = sentimentAnalyzer.analyze(feedbackText);

    let sentiment;
    if (result.score > 0) sentiment = "Positive";
    else if (result.score < 0) sentiment = "Negative";
    else sentiment = "Neutral";

    // Save feedback in DB
    const feedback = new Feedback({
      studentName,
      feedbackText,
      sentiment,
    });

    await feedback.save();

    res.json({
      success: true,
      message: "Feedback submitted successfully",
      data: feedback,
    });
  } catch (error) {
    console.error("Create Feedback Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
export const getAllFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: feedbacks,
    });
  } catch (error) {
    console.error("Get Feedback Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

