require("dotenv").config(); // Ensure .env variables are loaded before anything else

const express = require("express");
const cors = require("cors");
const passport = require("passport");
const session = require("express-session");
const { Client } = require("pg"); // PostgreSQL client

const authRoutes = require("./routes/authRoutes"); // Authentication routes
const resumesRoute = require("./routes/resumes"); // Resume routes (CRUD)

require("./config/passport"); // OAuth passport strategies

// ✅ Debug: Check environment variables
console.log("Google Client ID:", process.env.GOOGLE_CLIENT_ID);
console.log("GitHub Client ID:", process.env.GITHUB_CLIENT_ID);
console.log("JWT Secret:", process.env.JWT_SECRET ? "Loaded" : "Not Loaded");

const app = express();

// ✅ Set up PostgreSQL client
const client = new Client({
  host: process.env.PG_HOST || "localhost", // PostgreSQL host from .env or default to localhost
  port: process.env.PG_PORT || 5432, // Default PostgreSQL port
  user: process.env.PG_USER || "postgres", // PostgreSQL username from .env or default
  password: process.env.PG_PASSWORD || "padi_padi", // PostgreSQL password from .env or default
  database: process.env.PG_DATABASE || "resumify_db", // PostgreSQL database name from .env or default
});

client.connect() // Connect to the PostgreSQL database
  .then(() => console.log("Connected to PostgreSQL"))
  .catch((err) => console.error("Error connecting to PostgreSQL", err));

// ✅ Middleware
app.use(express.json());
app.use(cors({ origin: "http://localhost:4000", credentials: true }));

app.use(
  session({
    secret: process.env.JWT_SECRET || "default_secret",
    resave: false,
    saveUninitialized: true,
  })
);
app.use(passport.initialize());
app.use(passport.session());

// ✅ Root Test Route
app.get("/", (req, res) => {
  res.send("✅ Backend is running!");
});

// ✅ Authentication Routes
app.use("/api/auth", authRoutes);

// ✅ Resume Routes (Include DELETE functionality and more)
app.use("/api/resumes", resumesRoute);

// ✅ Server Listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
