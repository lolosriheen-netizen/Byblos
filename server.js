// server.js
import express from "express";
import cors from "cors";

const app = express();

// Allow requests from any origin (your Netlify frontend)
app.use(cors());
app.use(express.json());

// In-memory storage of questions (you can later replace with a database)
let questions = {
  q1: "What is your favorite color?",
  q2: "What city were you born in?"
};

// GET /api/questions → return current questions
app.get("/api/questions", (req, res) => {
  res.json(questions);
});

// POST /api/questions → update questions (admin)
app.post("/api/questions", (req, res) => {
  const { q1, q2 } = req.body;

  if (q1) questions.q1 = q1;
  if (q2) questions.q2 = q2;

  res.json({ message: "Questions updated successfully", questions });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
