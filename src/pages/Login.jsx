import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem('userAccount'));

    if (savedUser && savedUser.email === email && savedUser.password === password) {
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('currentUser', JSON.stringify(savedUser));
      onLogin(savedUser);
      navigate('/market');
    } else {
      alert("Account not found. Please Sign Up first!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900 px-4">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border-b-8 border-blue-600">
        <h2 className="text-4xl font-black text-slate-800 mb-2 tracking-tight">Login</h2>
        <p className="text-slate-500 mb-8 font-medium">Manage your billboards today.</p>
        <form onSubmit={handleLogin} className="space-y-5">
          <input type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 outline-none transition" />
          <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 outline-none transition" />
          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-black text-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all uppercase">Sign In</button>
        </form>
        <p className="mt-8 text-center text-slate-400 font-bold text-sm">New here? <Link to="/signup" className="text-blue-600 hover:underline">Create Account</Link></p>
      </div>
    </div>
  );
};

export default Login;