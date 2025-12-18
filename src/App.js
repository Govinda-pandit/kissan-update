import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AISidebar from './components/AISidebar';

import Login from './pages/Login';
import Home from './pages/Home';
import Schemes from './pages/Schemes';
import MandiRates from './pages/MandiRates';
import CropGuide from './pages/CropGuide';
import NearMe from './pages/NearMe';

import './index.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    // Check if user is already logged in (from localStorage)
    const savedLoginState = localStorage.getItem('kisanUpdateLogin');
    return savedLoginState === 'true';
  });

  useEffect(() => {
    // Save login state to localStorage
    localStorage.setItem('kisanUpdateLogin', isLoggedIn);
  }, [isLoggedIn]);

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white">
        {/* Navigation */}
        {isLoggedIn && <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />}

        {/* Main Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
            <Route path="/" element={<Home isLoggedIn={isLoggedIn} />} />
            <Route path="/schemes" element={<Schemes />} />
            <Route path="/mandi-rates" element={<MandiRates />} />
            <Route path="/crop-guide" element={<CropGuide />} />
            <Route path="/services" element={<NearMe />} />
            
            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        {/* Footer */}
        {isLoggedIn && <Footer />}

        {/* AI Sidebar (Chat Bot) - Only show when logged in */}
        {isLoggedIn && <AISidebar />}
      </div>
    </Router>
  );
}

export default App;
