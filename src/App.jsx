import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Import all your pages
import Landing from './pages/Landing';
import Intro from './pages/Intro';
import Roles from './pages/Roles';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Welcome from './pages/Welcome';
import Dashboard from './pages/Dashboard';
import Funds from './pages/Funds';
import FundDetails from './pages/FundDetails';
import Compare from './pages/Compare';
import Profile from './pages/Profile';

// Note: Do NOT import ExploreFunds.jsx as it doesn't exist in your file structure

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Default route - show Roles page */}
          <Route path="/" element={<Roles />} />
          
          {/* Other routes */}
          <Route path="/landing" element={<Landing />} />
          <Route path="/intro" element={<Intro />} />
          <Route path="/roles" element={<Roles />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/fund/:id" element={<FundDetails />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/profile" element={<Profile />} />
          
          {/* Role-specific dashboards */}
          <Route path="/investor/dashboard" element={<Dashboard role="investor" />} />
          <Route path="/admin/dashboard" element={<Dashboard role="admin" />} />
          <Route path="/advisor/dashboard" element={<Dashboard role="advisor" />} />
          <Route path="/analyst/dashboard" element={<Dashboard role="analyst" />} />
          
          {/* Catch all - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </App>
  );
}

export default App;