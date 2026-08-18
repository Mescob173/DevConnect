const express = require("express");
const Question = require("../models/Question");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const questions = await Question.find()
      .populate("category")
      .populate("user", "username")
      .sort({ createdAt: -1 });

    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, content, category, user } = req.body;

    const question = new Question({
      title,
      content,
      category,
      user
    });

    await question.save();
    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;