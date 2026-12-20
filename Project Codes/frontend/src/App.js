import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";

import Dashboard from "./pages/Dashboard";
import TemplateSelection from "./components/Templates/TemplateSelection";
import ResumeBuilder from "./pages/ResumeBuilder";
import ViewResumes from "./pages/ViewResumes";
import ResumeDetails from "./pages/ResumeDetails";

// Optional: You can create a PrivateRoute HOC to protect authenticated routes
// const PrivateRoute = ({ children }) => {
//   const isLoggedIn = !!localStorage.getItem("token");
//   return isLoggedIn ? children : <Navigate to="/login" replace />;
// };

function App() {
  return (
    <Router>
      <Routes>
        {/* Root redirect */}
        <Route path="/" element={<Navigate replace to="/login" />} />

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* App Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/select-template" element={<TemplateSelection />} />
        <Route path="/resume-builder" element={<ResumeBuilder />} />
        <Route path="/view-resumes" element={<ViewResumes />} />
        <Route path="/resume/:id" element={<ResumeDetails />} />

        {/* Catch-all route */}
        <Route path="*" element={<Navigate replace to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
