const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const passport = require("passport");
const { PrismaClient } = require("@prisma/client");
const authenticateUser = require("../middleware/authMiddleware");

const prisma = new PrismaClient();
const router = express.Router();

/* ================= SIGNUP ================= */
router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return res.status(400).json({ error: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
      select: { id: true, name: true, email: true },
    });

    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(201).json({ token, user });
  } catch (error) {
    res.status(500).json({ error: "Signup failed" });
  }
});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (error) {
    res.status(500).json({ error: "Login failed" });
  }
});

/* ================= GOOGLE OAUTH ================= */
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "http://localhost:4000/login",
  }),
  (req, res) => {
    const token = jwt.sign(
      { userId: req.user.id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.redirect(`http://localhost:4000/dashboard?token=${token}`);
  }
);

/* ================= GITHUB OAUTH ================= */
router.get(
  "/github",
  passport.authenticate("github", { scope: ["user:email"] })
);

router.get(
  "/github/callback",
  passport.authenticate("github", {
    session: false,
    failureRedirect: "http://localhost:4000/login",
  }),
  (req, res) => {
    const token = jwt.sign(
      { userId: req.user.id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.redirect(`http://localhost:4000/dashboard?token=${token}`);
  }
);

/* ================= PROFILE ================= */
router.get("/profile", authenticateUser, async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user.userId },
    select: { id: true, name: true, email: true },
  });

  res.json({ user });
});

/* ================= UPDATE PROFILE ================= */
router.put("/update-profile", authenticateUser, async (req, res) => {
  const { name } = req.body;

  const user = await prisma.user.update({
    where: { id: req.user.userId },
    data: { name },
    select: { id: true, name: true, email: true },
  });

  res.json({ user });
});

/* ================= RESUME CRUD ================= */

// CREATE resume
router.post("/resumes", authenticateUser, async (req, res) => {
  const resume = await prisma.resume.create({
    data: {
      title: req.body.title,
      content: req.body.content,
      userId: req.user.userId,
    },
  });

  res.status(201).json({ resume });
});

// GET all resumes
router.get("/resumes", authenticateUser, async (req, res) => {
  const resumes = await prisma.resume.findMany({
    where: { userId: req.user.userId },
    orderBy: { createdAt: "desc" },
  });

  res.json({ resumes });
});

// UPDATE resume
router.put("/resumes/:id", authenticateUser, async (req, res) => {
  const resume = await prisma.resume.findFirst({
    where: {
      id: Number(req.params.id),
      userId: req.user.userId,
    },
  });

  if (!resume) {
    return res.status(404).json({ error: "Resume not found" });
  }

  const updated = await prisma.resume.update({
    where: { id: resume.id },
    data: { content: req.body.content },
  });

  res.json({ updated });
});

// DELETE resume ✅ (ADDED)
router.delete("/resumes/:id", authenticateUser, async (req, res) => {
  try {
    const resumeId = Number(req.params.id);
    const userId = req.user.userId;

    const resume = await prisma.resume.findFirst({
      where: { id: resumeId, userId },
    });

    if (!resume) {
      return res.status(404).json({ error: "Resume not found or unauthorized" });
    }

    await prisma.resume.delete({
      where: { id: resumeId },
    });

    res.json({ message: "Resume deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete resume" });
  }
});

module.exports = router;
