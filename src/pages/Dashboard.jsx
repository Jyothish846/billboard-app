import React, { useState, useEffect } from 'react';

const Dashboard = ({ user, showToast }) => {
  const [billboards, setBillboards] = useState([]);
  const [newLocation, setNewLocation] = useState('');
  const [newPrice, setNewPrice] = useState('');
  
  // UPDATE STATE: Track which item is being edited
  const [editingId, setEditingId] = useState(null);
  const [editLocation, setEditLocation] = useState('');
  const [editPrice, setEditPrice] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('allBillboards')) || [];
    setBillboards(Array.isArray(saved) ? saved : []);
  }, []);

  if (!user) return null;

  const myBillboards = billboards.filter(b => b.owner === user.username);
  const myBookings = billboards.filter(b => b.bookedBy === user.username);

  const handleAdd = (e) => {
    e.preventDefault();
    const newAd = { id: Date.now(), location: newLocation, price: newPrice, owner: user.username, isBooked: false, bookedBy: null };
    const updated = [...billboards, newAd];
    setBillboards(updated);
    localStorage.setItem('allBillboards', JSON.stringify(updated));
    setNewLocation(''); setNewPrice('');
    showToast("LISTING CREATED");
  };

  // --- THE UPDATE LOGIC ---
  const startEdit = (billboard) => {
    setEditingId(billboard.id);
    setEditLocation(billboard.location);
    setEditPrice(billboard.price);
  };

  const saveUpdate = (id) => {
    const updated = billboards.map(b => 
      b.id === id ? { ...b, location: editLocation, price: editPrice } : b
    );
    setBillboards(updated);
    localStorage.setItem('allBillboards', JSON.stringify(updated));
    setEditingId(null);
    showToast("LISTING UPDATED", "success");
  };
  // -----------------------

  const handleUnbook = (id) => {
    const updated = billboards.map(b => b.id === id ? { ...b, isBooked: false, bookedBy: null } : b);
    setBillboards(updated);
    localStorage.setItem('allBillboards', JSON.stringify(updated));
    showToast("BOOKING CANCELLED", "info");
  };

  const handleDelete = (id) => {
    const updated = billboards.filter(b => b.id !== id);
    setBillboards(updated);
    localStorage.setItem('allBillboards', JSON.stringify(updated));
    showToast("LISTING REMOVED", "info");
  };

  return (
    <div className="pt-4 px-8 pb-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-8 mt-2 uppercase">Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* LISTINGS COLUMN */}
        <div className="space-y-4">
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Your Listed Spaces</h2>
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            {myBillboards.length > 0 ? myBillboards.map(b => (
              <div key={b.id} className="p-5 flex justify-between items-center border-b last:border-0 border-slate-100 dark:border-slate-700/50">
                
                {editingId === b.id ? (
                  /* EDITING MODE UI */
                  <div className="flex gap-2 flex-1 mr-4">
                    <input value={editLocation} onChange={(e) => setEditLocation(e.target.value)} className="flex-1 bg-slate-50 dark:bg-slate-900 p-2 rounded-lg text-sm outline-none border border-blue-500" />
                    <input value={editPrice} onChange={(e) => setEditPrice(e.target.value)} className="w-20 bg-slate-50 dark:bg-slate-900 p-2 rounded-lg text-sm outline-none border border-blue-500" />
                  </div>
                ) : (
                  /* NORMAL MODE UI */
                  <div>
                    <p className="font-bold text-slate-800 dark:text-white">{b.location}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">${b.price} / Month</p>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  {editingId === b.id ? (
                    <button onClick={() => saveUpdate(b.id)} className="bg-green-500 text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase">Save</button>
                  ) : (
                    <button onClick={() => startEdit(b)} className="p-2 text-slate-300 hover:text-blue-500 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                  )}
                  <button onClick={() => handleDelete(b.id)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                </div>
              </div>
            )) : <p className="p-10 text-center text-slate-400 text-[10px] uppercase tracking-widest">No listings</p>}
          </div>
        </div>

        {/* BOOKINGS COLUMN */}
        <div className="space-y-4">
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Active Reservations</h2>
          <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            {myBookings.length > 0 ? myBookings.map(b => (
              <div key={b.id} className="p-5 flex justify-between items-center border-b last:border-0 border-slate-100 dark:border-slate-700/50">
                <p className="font-bold text-slate-800 dark:text-white">{b.location}</p>
                <button onClick={() => handleUnbook(b.id)} className="text-[10px] font-black text-red-500 bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-xl hover:bg-red-100 transition-all">CANCEL</button>
              </div>
            )) : <p className="p-10 text-center text-slate-400 text-[10px] uppercase tracking-widest">No reservations</p>}
          </div>
        </div>
      </div>

      {/* CREATE SECTION */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
        <h2 className="text-xl font-black mb-6 text-slate-900 dark:text-white uppercase tracking-tight">Post New Billboard</h2>
        <form onSubmit={handleAdd} className="flex flex-col md:flex-row gap-4">
          <input type="text" placeholder="Billboard Location" required value={newLocation} onChange={(e) => setNewLocation(e.target.value)} className="flex-1 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-600 transition-all" />
          <input type="number" placeholder="Price" required value={newPrice} onChange={(e) => setNewPrice(e.target.value)} className="w-full md:w-40 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-600 transition-all" />
          <button className="bg-blue-600 text-white px-10 py-4 rounded-xl font-black text-xs tracking-widest hover:bg-blue-700 active:scale-95 transition-all shadow-lg shadow-blue-500/20">CREATE LISTING</button>
        </form>
      </div>
    </div>
  );
};

export default Dashboard;