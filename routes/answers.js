const express = require("express");
const Answer = require("../models/Answer");
const User = require("../models/User");

const router = express.Router();

router.get("/:questionId", async (req, res) => {
  try {
    const answers = await Answer.find({
      question: req.params.questionId
    })
      .populate("user", "username")
      .sort({ createdAt: 1 });

    res.json(answers);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Could not load answers."
    });
  }
});

router.post("/", async (req, res) => {
  try {
    const { content, question, username } = req.body;

    if (!content || !question || !username) {
      return res.status(400).json({
        message: "Missing answer information."
      });
    }

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(404).json({
        message: "User not found."
      });
    }

    const answer = new Answer({
      content,
      question,
      user: user._id
    });

    await answer.save();

    res.status(201).json({
      message: "Answer posted successfully."
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Could not post answer."
    });
  }
});

module.exports = router;