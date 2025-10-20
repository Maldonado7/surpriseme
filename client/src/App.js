import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Pricing from './pages/Pricing';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="container nav-container">
            <Link to="/" className="logo">
              <span className="gradient-text">CommitCraft</span>
            </Link>
            <div className="nav-links">
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/pricing">Pricing</Link>
              <button className="btn btn-primary">Get Started</button>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/pricing" element={<Pricing />} />
        </Routes>

        <footer className="footer">
          <div className="container">
            <p>&copy; 2025 CommitCraft. Built with AI for developers.</p>
            <div className="footer-links">
              <a href="#docs">Docs</a>
              <a href="#api">API</a>
              <a href="#blog">Blog</a>
              <a href="#support">Support</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
