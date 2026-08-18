const express = require("express");
const Question = require("../models/Question");
const User = require("../models/User");

const router = express.Router();

router.get("/:categoryId", async (req, res) => {
  try {
    const questions = await Question.find({
      category: req.params.categoryId
    })
      .populate("user", "username")
      .sort({ createdAt: -1 });

    res.json(questions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not load questions." });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, content, category, username } = req.body;

    if (!title || !content || !category || !username) {
      return res.status(400).json({
        message: "Missing question information."
      });
    }

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(404).json({
        message: "User not found."
      });
    }

    const question = new Question({
      title,
      content,
      category,
      user: user._id
    });

    await question.save();

    res.status(201).json({
      message: "Question posted successfully."
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Could not post question."
    });
  }
});

module.exports = router;