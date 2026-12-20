const express = require("express");
const jwt = require("jsonwebtoken");
const { Client } = require("pg");
const router = express.Router();

// PostgreSQL client setup
const client = new Client({
  host: "localhost",
  port: 5432,
  user: "postgres",
  password: "padi_padi",
  database: "resumify_db",
});

client.connect();

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1];

  if (!token) return res.status(403).send("Access denied!");

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "nsy17NSY17");
    req.user = decoded;
    next();
  } catch (err) {
    console.error("Invalid token:", err.message);
    return res.status(401).send("Invalid token");
  }
};

// ✅ NEW: GET all resumes for a logged-in user
router.get("/resumes", verifyToken, async (req, res) => {
  const userId = req.user.id;

  try {
    const result = await client.query(
      "SELECT * FROM resumes WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );

    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Error fetching resumes:", err.message);
    res.status(500).send("Server error");
  }
});

// DELETE Resume
router.delete("/delete-resume/:id", verifyToken, async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const resume = await client.query(
      "SELECT * FROM resumes WHERE id = $1 AND user_id = $2",
      [id, userId]
    );

    if (resume.rowCount === 0) {
      return res.status(404).send("Resume not found or unauthorized");
    }

    const result = await client.query(
      "DELETE FROM resumes WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rowCount === 0) {
      return res.status(404).send("Resume not found");
    }

    res.status(200).send("Resume deleted successfully");
  } catch (err) {
    console.error("Error deleting resume:", err.message);
    res.status(500).send("Server error");
  }
});

module.exports = router;
