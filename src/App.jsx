import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// These paths match your folder structure
import Navbar from './components/Navbar'; 
import Login from './pages/Login';
import Signup from './pages/Signup';
import Marketplace from './pages/Marketplace';
import Dashboard from './pages/Dashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('currentUser')) || null);

  // 1. TOAST STATE
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // 2. TOAST LOGIC
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    // Auto-hide after 3 seconds
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', JSON.stringify(userData));
    showToast(`Welcome, ${userData.username}!`);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    setIsLoggedIn(false);
    setUser(null);
    showToast("Logged out successfully", "info");
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 relative">
        
        {isLoggedIn && <Navbar user={user} onLogout={handleLogout} />}
        
        <Routes>
          <Route 
            path="/login" 
            element={!isLoggedIn ? <Login onLogin={handleLogin} /> : <Navigate to="/market" />} 
          />
          <Route 
            path="/signup" 
            element={!isLoggedIn ? <Signup /> : <Navigate to="/market" />} 
          />
          
          {/* Passed showToast as a prop to Marketplace and Dashboard */}
          <Route 
            path="/market" 
            element={isLoggedIn ? <Marketplace user={user} showToast={showToast} /> : <Navigate to="/login" />} 
          />
          <Route 
            path="/dashboard" 
            element={isLoggedIn ? <Dashboard user={user} showToast={showToast} /> : <Navigate to="/login" />} 
          />
          
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>

        {/* 3. THE TOAST UI */}
        {toast.show && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-bottom-5 duration-300">
            <div className={`px-6 py-3 rounded-2xl shadow-2xl border flex items-center gap-3 min-w-[280px] justify-center transition-all ${
              toast.type === 'success' 
              ? 'bg-white dark:bg-slate-800 border-green-500/50 text-green-600 dark:text-green-400' 
              : 'bg-white dark:bg-slate-800 border-blue-500/50 text-blue-600 dark:text-blue-400'
            }`}>
              {/* Small status dot */}
              <div className={`w-2 h-2 rounded-full animate-pulse ${toast.type === 'success' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
              <span className="font-black text-xs uppercase tracking-widest">{toast.message}</span>
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;