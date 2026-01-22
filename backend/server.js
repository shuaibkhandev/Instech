require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/user/authRoutes");
const task = require("./routes/task/task");
const project = require("./routes/project/project")
const analytics = require("./routes/analytics/analytics");
const app = express();

// Connect DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/projects", project);
app.use("/api/tasks", task);
app.use("/api/analytics", analytics);

// Test Route
app.get("/", (req, res) => {
  res.send("Instech Sol API is running...");
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
