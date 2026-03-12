
import React, { useState } from 'react';
import { FoodItem } from '../types';

interface OrderPageProps {
  foodItems: FoodItem[];
  onRequest: (itemId: string, message: string) => void;
  onBack: () => void;
}

const OrderPage: React.FC<OrderPageProps> = ({ foodItems, onRequest, onBack }) => {
  const [selectedItem, setSelectedItem] = useState<FoodItem | null>(null);
  const [message, setMessage] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [donorReply, setDonorReply] = useState<string | null>(null);

  const handleRequest = () => {
    if (selectedItem) {
      onRequest(selectedItem.id, message);
      setShowConfirmation(true);
      
      // Simulate donor reply after 5 seconds
      setTimeout(() => {
        setDonorReply(`Hi! I've received your request for ${selectedItem.name}. I'll have it ready for you in 20 minutes!`);
      }, 5000);

      setTimeout(() => {
        setShowConfirmation(false);
        setSelectedItem(null);
        setMessage('');
      }, 3000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* ... existing code ... */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Request Food</h2>
          <p className="text-slate-500 font-medium">Browse available surplus and request what you need.</p>
        </div>
        <button 
          onClick={onBack}
          className="bg-slate-100 text-slate-600 px-6 py-3 rounded-2xl font-bold hover:bg-slate-200 transition-all"
        >
          Back to Dashboard
        </button>
      </div>

      {donorReply && (
        <div className="fixed top-24 right-10 z-[120] animate-in slide-in-from-right-10 duration-500">
          <div className="bg-white p-6 rounded-[2rem] shadow-2xl border border-emerald-100 max-w-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-xl">👤</div>
              <div>
                <p className="font-black text-slate-900 text-sm">Donor Reply</p>
                <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Just Now</p>
              </div>
              <button onClick={() => setDonorReply(null)} className="ml-auto text-slate-300 hover:text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
            <p className="text-slate-600 text-sm font-medium leading-relaxed">{donorReply}</p>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 bg-emerald-50 text-emerald-600 py-2 rounded-xl text-xs font-black hover:bg-emerald-100 transition-all">Thanks!</button>
              <button className="flex-1 bg-slate-900 text-white py-2 rounded-xl text-xs font-black hover:bg-slate-800 transition-all">On my way</button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {foodItems.filter(item => item.status === 'available').map((item) => (
          <div key={item.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden group">
            <div className="h-48 overflow-hidden relative">
              <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-4 right-4 bg-emerald-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                {item.category}
              </div>
            </div>
            <div className="p-8 space-y-4">
              <h3 className="text-xl font-black text-slate-900">{item.name}</h3>
              <p className="text-slate-500 text-sm line-clamp-2">{item.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <span className="text-emerald-600 font-bold">{item.quantity}</span>
                <button 
                  onClick={() => setSelectedItem(item)}
                  className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-emerald-600 transition-all"
                >
                  Request
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-[3rem] p-10 shadow-2xl border border-white/20 animate-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Confirm Request</h3>
              <button onClick={() => setSelectedItem(null)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <img src={selectedItem.imageUrl} alt="" className="w-16 h-16 rounded-xl object-cover" />
                <div>
                  <h4 className="font-black text-slate-900">{selectedItem.name}</h4>
                  <p className="text-xs text-slate-500 font-medium">{selectedItem.quantity} • {selectedItem.category}</p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Message to Donor (Optional)</label>
                <textarea 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g., I'll pick this up in 30 mins..."
                  className="w-full h-32 bg-slate-50 border border-slate-100 rounded-2xl p-4 text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              <button 
                onClick={handleRequest}
                className="w-full bg-emerald-600 text-white py-5 rounded-[1.5rem] font-black shadow-xl shadow-emerald-100 hover:bg-emerald-500 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Send Request Now
              </button>
            </div>
          </div>
        </div>
      )}

      {showConfirmation && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[110] animate-in slide-in-from-bottom-10 duration-500">
          <div className="bg-slate-900 text-white px-8 py-5 rounded-3xl shadow-2xl flex items-center gap-4 border border-white/10">
            <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div>
              <p className="font-black text-sm">Request Sent Successfully!</p>
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">Donor will reply fast via message box</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderPage;
