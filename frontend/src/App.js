import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";

import Dashboard from "./pages/Dashboard";
import TemplateSelection from "./components/Templates/TemplateSelection";
import ResumeBuilder from "./pages/ResumeBuilder";
import CoverLetterStudio from "./pages/CoverLetterStudio";
import JobTracker from "./pages/JobTracker";
import InterviewPrep from "./pages/InterviewPrep";
import ViewResumes from "./pages/ViewResumes";
import ResumeDetails from "./pages/ResumeDetails";

function App() {
  return (
    <Router>
      <Routes>
        {/* SEO Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* App */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/select-template" element={<TemplateSelection />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />
        <Route path="/cover-letter" element={<CoverLetterStudio />} />
        <Route path="/job-tracker" element={<JobTracker />} />
        <Route path="/interview-prep" element={<InterviewPrep />} />
        <Route path="/view-resumes" element={<ViewResumes />} />
        <Route path="/resume/:id" element={<ResumeDetails />} />

        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
