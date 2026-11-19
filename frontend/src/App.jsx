import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Portfolio from "./pages/Portfolio";
import RecruiterDashboard from "./pages/RecruiterDashboard";
import SkillGap from "./pages/SkillGap";
import InterviewPrep from "./pages/InterviewPrep";
import ResumeChat from "./pages/ResumeChat";
import AtsScanner from "./pages/AtsScanner";
import ResumeSync from "./pages/ResumeSync";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import JobMatching from "./pages/JobMatching";
import ProfileManager from "./pages/ProfileManager";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/portfolio/:slug" element={<Portfolio />} />
          <Route
            path="/profile-manager"
            element={
              <ProtectedRoute>
                <ProfileManager />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recruiter"
            element={
              <ProtectedRoute roleRequired="recruiter">
                <RecruiterDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/skill-gap"
            element={
              <ProtectedRoute>
                <SkillGap />
              </ProtectedRoute>
            }
          />
          <Route
            path="/interview"
            element={
              <ProtectedRoute>
                <InterviewPrep />
              </ProtectedRoute>
            }
          />
          <Route
            path="/resume-chat"
            element={
              <ProtectedRoute>
                <ResumeChat />
              </ProtectedRoute>
            }
          />
          <Route
            path="/ats-scanner"
            element={
              <ProtectedRoute>
                <AtsScanner />
              </ProtectedRoute>
            }
          />
          <Route
            path="/resume-sync"
            element={
              <ProtectedRoute>
                <ResumeSync />
              </ProtectedRoute>
            }
          />
          <Route
            path="/analytics"
            element={
              <ProtectedRoute>
                <AnalyticsDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/job-matching"
            element={
              <ProtectedRoute>
                <JobMatching />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/profile-manager" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}