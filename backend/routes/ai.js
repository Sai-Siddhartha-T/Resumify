const express = require("express");
const router = express.Router();
const aiProvider = require("../services/aiProvider");

router.get("/status", (req, res) => {
  res.json({
    provider: aiProvider.getActiveProvider(),
    status: "ready",
  });
});

router.post("/enhance-bullet", async (req, res) => {
  try {
    const { bullet } = req.body;
    const result = await aiProvider.enhanceBullet(bullet || "");
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to enhance bullet" });
  }
});

router.post("/generate-summary", async (req, res) => {
  try {
    const { resume } = req.body;
    const result = await aiProvider.generateSummary(resume || {});
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to generate summary" });
  }
});

router.post("/check-language", async (req, res) => {
  try {
    const { text } = req.body;
    const result = await aiProvider.checkLanguage(text || "");
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to check language" });
  }
});

router.post("/interview-questions", async (req, res) => {
  try {
    const { role, skills } = req.body;
    const result = await aiProvider.interviewQuestions(role, skills || []);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to generate interview questions" });
  }
});

module.exports = router;
