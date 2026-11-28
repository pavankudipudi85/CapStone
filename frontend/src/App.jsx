import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Login from './components/pages/Login';
import SignUp from './components/pages/SignUp';
import Dashboard from './components/pages/Dashboard';
import Documents from './components/pages/Documents';
import AIAnalysis from './components/pages/AIAnalysis';
import RAGSearch from './components/pages/RAGSearch';
import Evidence from './components/pages/Evidence';
import RiskAnalysis from './components/pages/RiskAnalysis';
import ReviewerAdjudication from './components/pages/ReviewerAdjudication';
import History from './components/pages/History';
import Analytics from './components/pages/Analytics';
import Settings from './components/pages/Settings';
import Notifications from './components/pages/Notifications';
import ChatBot from './components/common/ChatBot';
import About from './components/pages/About';
import Developers from './components/pages/Developers';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('currentUser');
      const token = localStorage.getItem('authToken');
      if (token && stored) {
        setCurrentUser(JSON.parse(stored));
      }
    } catch (err) {
      console.error('Failed to restore session:', err);
    }

    const t = setTimeout(() => setIsLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    localStorage.setItem('authToken', 'user_logged_in');
    localStorage.setItem('currentUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
  };

  const isAuthenticated = !!currentUser;

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-container">
          <div className="loading-spinner">
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
            <div className="spinner-ring"></div>
          </div>
          <div className="loading-text">
            <h2>Evidence-Traceable</h2>
            <p>Information Extraction Platform</p>
            <span className="loading-sub">Loading your dashboard...</span>
          </div>
          <div className="loading-progress">
            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      {!isAuthenticated ? (
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/about" element={<About />} />
          <Route path="/developers" element={<Developers />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<SignUp onLogin={handleLogin} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      ) : (
        <div className="app-container">
          <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
          <div className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
            <Header
              toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
              onLogout={handleLogout}
              user={currentUser}
            />
            <div className="page-content">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/documents" element={<Documents />} />
                <Route path="/ai-analysis" element={<AIAnalysis />} />
                <Route path="/rag-search" element={<RAGSearch />} />
                <Route path="/evidence" element={<Evidence />} />
                <Route path="/risk-analysis" element={<RiskAnalysis />} />
                <Route path="/reviewer-adjudication" element={<ReviewerAdjudication />} />
                <Route path="/history" element={<History />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/about" element={<About />} />
                <Route path="/developers" element={<Developers />} />
                <Route path="/signup" element={<SignUp onLogin={handleLogin} />} />
                <Route path="*" element={<Navigate to="/dashboard" />} />
              </Routes>
            </div>
          </div>
          <Toaster position="top-right" />
          <ChatBot />
        </div>
      )}
    </Router>
  );
}

export default App;
