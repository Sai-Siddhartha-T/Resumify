const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const GitHubStrategy = require("passport-github2").Strategy;
const { PrismaClient } = require("@prisma/client");
require("dotenv").config();

const prisma = new PrismaClient();

/*
━━━━━━━━━━━━━━━━━━━━━━━━━━
❌ IMPORTANT
━━━━━━━━━━━━━━━━━━━━━━━━━━
We are using JWT, NOT sessions.
So serializeUser / deserializeUser are NOT required.

DO NOT REMOVE passport.initialize() from server.js
BUT we DO NOT use passport.session()
━━━━━━━━━━━━━━━━━━━━━━━━━━
*/

// =======================
// GOOGLE STRATEGY
// =======================
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value;
        if (!email) return done(new Error("Google email not found"));

        let user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user) {
          user = await prisma.user.create({
            data: {
              name: profile.displayName,
              email,
              password: null, // ✅ MUST be null, not ""
            },
          });
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

// =======================
// GITHUB STRATEGY
// =======================
passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: process.env.GITHUB_CALLBACK_URL,
      scope: ["user:email"],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // GitHub often hides email — we must fetch it
        const email = profile.emails?.find(e => e.primary)?.value
          || profile.emails?.[0]?.value;

        if (!email) {
          return done(new Error("GitHub email not available"));
        }

        let user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user) {
          user = await prisma.user.create({
            data: {
              name: profile.displayName || profile.username,
              email,
              password: null, // ✅ MUST be null
            },
          });
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

module.exports = passport;
