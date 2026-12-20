const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const passport = require("passport");
const { PrismaClient } = require("@prisma/client");
const authenticateUser = require("../middleware/authMiddleware");

const prisma = new PrismaClient();
const router = express.Router();

/** ✅ User Signup */
router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    });

    console.log("✅ New user registered:", user);
    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    console.error("❌ Signup Error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

/** ✅ User Login */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    console.log("✅ User logged in:", user);
    res.status(200).json({ message: "Login successful", token, user });
  } catch (error) {
    console.error("❌ Login Error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

/** ✅ Google OAuth Login */
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  async (req, res) => {
    try {
      const token = jwt.sign({ userId: req.user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });

      res.redirect(
        `http://localhost:4000/dashboard?token=${token}&name=${req.user.name}&email=${req.user.email}&picture=${req.user.picture}`
      );
    } catch (error) {
      console.error("❌ Google OAuth Callback Error:", error);
      res.redirect("/login");
    }
  }
);

/** ✅ GitHub OAuth Login */
router.get("/github", passport.authenticate("github", { scope: ["user:email"] }));

router.get(
  "/github/callback",
  passport.authenticate("github", { failureRedirect: "/login" }),
  async (req, res) => {
    try {
      const token = jwt.sign({ userId: req.user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });

      res.redirect(
        `http://localhost:4000/dashboard?token=${token}&name=${req.user.name}&email=${req.user.email}&picture=${req.user.picture}`
      );
    } catch (error) {
      console.error("❌ GitHub OAuth Callback Error:", error);
      res.redirect("/login");
    }
  }
);

/** ✅ Get Authenticated User Profile */
router.get("/profile", authenticateUser, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: { id: true, name: true, email: true, picture: true },
    });

    if (!user) return res.status(404).json({ error: "User not found" });

    res.status(200).json({ user });
  } catch (error) {
    console.error("❌ Profile Fetch Error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

/** ✅ Update User Profile */
router.put("/update-profile", authenticateUser, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || name.trim() === "") {
      return res.status(400).json({ error: "Name cannot be empty" });
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user.userId },
      data: { name },
      select: { id: true, name: true, email: true, picture: true },
    });

    console.log("✅ User profile updated:", updatedUser);
    res.status(200).json({ user: updatedUser });
  } catch (error) {
    console.error("❌ Profile Update Error:", error.message);
    res.status(500).json({ error: "Failed to update profile" });
  }
});

/** ✅ Save a Resume */
router.post("/save-resume", authenticateUser, async (req, res) => {
  try {
    const { title, content } = req.body;
    const userId = req.user.userId;

    const resume = await prisma.resume.create({
      data: { title, content, userId },
    });

    console.log("✅ Resume saved:", resume);
    res.status(201).json({ message: "Resume saved successfully", resume });
  } catch (error) {
    console.error("❌ Resume Save Error:", error);
    res.status(500).json({ error: "Failed to save resume" });
  }
});

/** ✅ Fetch All Resumes of Logged In User */
router.get("/resumes", authenticateUser, async (req, res) => {
  try {
    const userId = req.user.userId;

    const resumes = await prisma.resume.findMany({
      where: { userId },
      select: { id: true, title: true, content: true, createdAt: true },
    });

    res.status(200).json({ resumes });
  } catch (error) {
    console.error("❌ Fetch Resumes Error:", error);
    res.status(500).json({ error: "Failed to fetch resumes" });
  }
});

/** ✅ Update a Resume */
router.put("/update-resume/:id", authenticateUser, async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    const userId = req.user.userId;

    const resume = await prisma.resume.update({
      where: { id: parseInt(id), userId },
      data: { content },
    });

    console.log("✅ Resume updated:", resume);
    res.status(200).json({ message: "Resume updated successfully", resume });
  } catch (error) {
    console.error("❌ Resume Update Error:", error);
    res.status(500).json({ error: "Failed to update resume" });
  }
});

module.exports = router;
