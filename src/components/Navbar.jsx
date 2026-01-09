import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  const [isDark, setIsDark] = useState(localStorage.getItem('theme') === 'dark');
  const location = useLocation();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Left: Logo */}
        <div className="flex items-center gap-4">
          <Link to="/market" className="text-xl font-black text-blue-600 tracking-tighter shrink-0">
            AD.SPACE
          </Link>

          {/* MOBILE TOGGLE (Visible only on small screens) */}
          <div className="flex md:hidden bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            <Link 
              to="/market" 
              className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${
                location.pathname === '/market' 
                ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' 
                : 'text-slate-400'
              }`}
            >
              MKT
            </Link>
            <Link 
              to="/dashboard" 
              className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${
                location.pathname === '/dashboard' 
                ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' 
                : 'text-slate-400'
              }`}
            >
              DASH
            </Link>
          </div>

          {/* DESKTOP LINKS (Visible only on md screens and up) */}
          <div className="hidden md:flex gap-6 font-bold text-slate-600 dark:text-slate-400 ml-4">
            <Link to="/market" className={`hover:text-blue-600 transition-colors ${location.pathname === '/market' ? 'text-blue-600' : ''}`}>Market</Link>
            <Link to="/dashboard" className={`hover:text-blue-600 transition-colors ${location.pathname === '/dashboard' ? 'text-blue-600' : ''}`}>Dashboard</Link>
          </div>
        </div>

        {/* Right: Theme & User */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:scale-105 transition-all border border-transparent dark:border-slate-700"
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          <div className="hidden sm:flex h-8 w-[1px] bg-slate-200 dark:bg-slate-800"></div>

          <button 
            onClick={onLogout}
            className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-3 sm:px-5 py-2 rounded-lg font-black text-[10px] hover:bg-red-100 transition-all border border-red-100 dark:border-red-900/30"
          >
            LOGOUT
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;