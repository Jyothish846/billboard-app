import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    const username = email.split('@')[0]; // The "Michael5" logic
    const userData = { email, username, password };

    localStorage.setItem('userAccount', JSON.stringify(userData));
    alert("Account created! Redirecting to login...");
    navigate('/login');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900 px-4">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border-b-8 border-blue-600">
        <h2 className="text-4xl font-black text-slate-800 mb-2 tracking-tight">Sign Up</h2>
        <p className="text-slate-500 mb-8 font-medium">Join the billboard marketplace.</p>
        <form onSubmit={handleSignup} className="space-y-5">
          <input type="email" placeholder="Email Address" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 outline-none transition" />
          <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 outline-none transition" />
          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-black text-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all uppercase">Create Account</button>
        </form>
        <p className="mt-8 text-center text-slate-400 font-bold text-sm">Already a member? <Link to="/login" className="text-blue-600 hover:underline">Log in</Link></p>
      </div>
    </div>
  );
};

export default Signup;