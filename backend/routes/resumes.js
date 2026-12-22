const express = require("express");
const { PrismaClient } = require("@prisma/client");
const authenticateUser = require("../middleware/authMiddleware");

const prisma = new PrismaClient();
const router = express.Router();

// Health check
router.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Resumes API working" });
});

// GET all resumes for authenticated user
router.get("/", authenticateUser, async (req, res) => {
  try {
    const resumes = await prisma.resume.findMany({
      where: { userId: req.user.userId },
      orderBy: { createdAt: "desc" },
    });
    res.json({ resumes });
  } catch (error) {
    console.error("Error fetching resumes:", error);
    res.status(500).json({ error: "Failed to fetch resumes" });
  }
});

// GET single resume
router.get("/:id", authenticateUser, async (req, res) => {
  try {
    const resume = await prisma.resume.findFirst({
      where: {
        id: Number(req.params.id),
        userId: req.user.userId,
      },
    });
    if (!resume) return res.status(404).json({ error: "Resume not found" });
    res.json({ resume });
  } catch (error) {
    console.error("Error fetching resume:", error);
    res.status(500).json({ error: "Failed to fetch resume" });
  }
});

// CREATE resume
router.post("/", authenticateUser, async (req, res) => {
  try {
    const { title, content, template } = req.body;
    const resume = await prisma.resume.create({
      data: {
        title: title || "Untitled Resume",
        content: content || {},
        template: template || "modern",
        userId: req.user.userId,
      },
    });
    res.status(201).json({ resume });
  } catch (error) {
    console.error("Error creating resume:", error);
    res.status(500).json({ error: "Failed to create resume" });
  }
});

// UPDATE resume
router.put("/:id", authenticateUser, async (req, res) => {
  try {
    const existing = await prisma.resume.findFirst({
      where: {
        id: Number(req.params.id),
        userId: req.user.userId,
      },
    });
    if (!existing) return res.status(404).json({ error: "Resume not found" });

    const updated = await prisma.resume.update({
      where: { id: existing.id },
      data: {
        title: req.body.title ?? existing.title,
        content: req.body.content ?? existing.content,
        template: req.body.template ?? existing.template,
      },
    });
    res.json({ resume: updated, updated });
  } catch (error) {
    console.error("Error updating resume:", error);
    res.status(500).json({ error: "Failed to update resume" });
  }
});

// DUPLICATE resume
router.post("/:id/duplicate", authenticateUser, async (req, res) => {
  try {
    const existing = await prisma.resume.findFirst({
      where: {
        id: Number(req.params.id),
        userId: req.user.userId,
      },
    });
    if (!existing) return res.status(404).json({ error: "Resume not found" });

    const copy = await prisma.resume.create({
      data: {
        title: `${existing.title} (Copy)`,
        content: existing.content,
        template: existing.template || "modern",
        userId: req.user.userId,
      },
    });
    res.status(201).json({ resume: copy });
  } catch (error) {
    console.error("Error duplicating resume:", error);
    res.status(500).json({ error: "Failed to duplicate resume" });
  }
});

// DELETE resume
router.delete("/:id", authenticateUser, async (req, res) => {
  try {
    const existing = await prisma.resume.findFirst({
      where: {
        id: Number(req.params.id),
        userId: req.user.userId,
      },
    });
    if (!existing) {
      return res.status(404).json({ error: "Resume not found or unauthorized" });
    }
    await prisma.resume.delete({ where: { id: existing.id } });
    res.json({ message: "Resume deleted successfully" });
  } catch (error) {
    console.error("Error deleting resume:", error);
    res.status(500).json({ error: "Failed to delete resume" });
  }
});

module.exports = router;
