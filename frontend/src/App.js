import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import SubmitFeedback from './pages/SubmitFeedback';
import Dashboard from './pages/Dashboard';
import ViewFeedback from './pages/ViewFeedback';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <h1 className="nav-logo">Student Feedback App</h1>
            <ul className="nav-menu">
              <li className="nav-item">
                <NavLink to="/" className="nav-link">Submit Feedback</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/view-feedback" className="nav-link">View Feedback</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
              </li>
            </ul>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<SubmitFeedback />} />
            <Route path="/view-feedback" element={<ViewFeedback />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>

        <footer className="footer">
          <div className="footer-content">
            <p>&copy; 2024 Student Feedback App. All rights reserved.</p>
            <p>Developed for Academic Purpose</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;