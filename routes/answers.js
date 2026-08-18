const express = require("express");
const Answer = require("../models/Answer");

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
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { content, question, user } = req.body;

    const answer = new Answer({
      content,
      question,
      user
    });

    await answer.save();
    res.status(201).json(answer);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;