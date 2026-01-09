import React, { useState, useEffect } from 'react';

const Marketplace = ({ user, showToast }) => {
  const [billboards, setBillboards] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('allBillboards')) || [];
    setBillboards(Array.isArray(saved) ? saved : []);
  }, []);

  const handleBook = (id) => {
    const updated = billboards.map(b => {
      if (b.id === id) {
        showToast("RESERVATION SUCCESSFUL");
        return { ...b, isBooked: true, bookedBy: user?.username || 'Anonymous' };
      }
      return b;
    });
    setBillboards(updated);
    localStorage.setItem('allBillboards', JSON.stringify(updated));
  };

  const filteredBillboards = billboards.filter(b => 
    b?.location?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-4 px-8 pb-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4 mt-2">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Marketplace</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium italic">Find your next ad space.</p>
        </div>
        <input 
          type="text" 
          placeholder="Search locations..." 
          className="w-full md:w-96 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBillboards.map(billboard => (
          <div key={billboard.id} className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col">
            <div className="p-8 flex-1">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">Available Now</span>
                  <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">{billboard.location}</h3>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-slate-900 dark:text-white">${billboard.price}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">/month</p>
                </div>
              </div>
              <div className="h-[1px] w-full bg-slate-100 dark:bg-slate-700/50 mb-8"></div>
              <button 
                onClick={() => handleBook(billboard.id)}
                disabled={billboard.isBooked}
                className={`w-full py-4 rounded-2xl font-black text-xs tracking-widest transition-all ${
                  billboard.isBooked 
                  ? 'bg-slate-100 dark:bg-slate-700 text-slate-400 cursor-not-allowed' 
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20 active:scale-95'
                }`}
              >
                {billboard.isBooked ? 'RESERVED' : 'RESERVE SPACE'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;