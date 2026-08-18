const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const authRoutes = require("./routes/auth");
const categoryRoutes = require("./routes/categories");
const questionRoutes = require("./routes/questions");
const answerRoutes = require("./routes/answers");

dotenv.config();
connectDB();

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/answers", answerRoutes);

app.get("/", (req, res) => {
  res.send("DevConnect server is running");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});