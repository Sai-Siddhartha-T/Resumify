import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";

import Dashboard from "./pages/Dashboard";
import TemplateSelection from "./components/Templates/TemplateSelection";
import ResumeBuilder from "./pages/ResumeBuilder";
import ViewResumes from "./pages/ViewResumes";
import ResumeDetails from "./pages/ResumeDetails";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate replace to="/login" />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* App */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/select-template" element={<TemplateSelection />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />
        <Route path="/view-resumes" element={<ViewResumes />} />
        <Route path="/resume/:id" element={<ResumeDetails />} />

        <Route path="*" element={<Navigate replace to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
