require("dotenv").config();

const express = require("express");
const cors = require("cors");
const passport = require("passport");

const authRoutes = require("./routes/authRoutes");
const resumesRoute = require("./routes/resumes");
const aiRoute = require("./routes/ai");

require("./config/passport"); // OAuth strategies

const app = express();

// =======================
// DEBUG (REMOVE IN PROD)
// =======================
console.log("Google Client ID Loaded:", !!process.env.GOOGLE_CLIENT_ID);
console.log("GitHub Client ID Loaded:", !!process.env.GITHUB_CLIENT_ID);
console.log("JWT Secret Loaded:", !!process.env.JWT_SECRET);

// =======================
// MIDDLEWARE
// =======================
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:4000",
    credentials: true,
  })
);

app.use(passport.initialize()); // ✅ NO passport.session()

// =======================
// ROUTES
// =======================
app.get("/", (req, res) => {
  res.send("✅ Backend is running!");
});

app.use("/api/auth", authRoutes);
app.use("/api/resumes", resumesRoute);
app.use("/api/ai", aiRoute);

// =======================
// SERVER
// =======================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
