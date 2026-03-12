
import React, { useState } from 'react';
import { FoodItem } from '../types';

interface DonatePageProps {
  onDonate: (item: Partial<FoodItem>) => void;
  onBack: () => void;
  isUploading: boolean;
  analysisResult: any;
  handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const DonatePage: React.FC<DonatePageProps> = ({ onDonate, onBack, isUploading, analysisResult, handleFileUpload }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: '',
    description: '',
    expiryDate: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onDonate({
      ...formData,
      id: Math.random().toString(36).substr(2, 9),
      status: 'available',
      imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400'
    });
    setFormData({ name: '', category: '', quantity: '', description: '', expiryDate: '' });
    alert('Thank you for your donation! It is now live on the platform.');
  };

  // Sync analysis result with form
  React.useEffect(() => {
    if (analysisResult) {
      setFormData(prev => ({
        ...prev,
        name: analysisResult.name || prev.name,
        category: analysisResult.category || prev.category,
        quantity: analysisResult.quantity || prev.quantity,
      }));
    }
  }, [analysisResult]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Donate Food</h2>
          <p className="text-slate-500 font-medium">Share your surplus and help feed the community.</p>
        </div>
        <button 
          onClick={onBack}
          className="bg-slate-100 text-slate-600 px-6 py-3 rounded-2xl font-bold hover:bg-slate-200 transition-all"
        >
          Back to Dashboard
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] border border-emerald-100 shadow-2xl relative overflow-hidden">
            <h3 className="text-2xl font-black text-slate-900 mb-4">AI Scan</h3>
            <p className="text-slate-500 text-sm font-medium mb-8">Take a photo of your food to automatically fill the details.</p>
            
            <label className="block w-full cursor-pointer group">
              <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
              <div className={`border-[3px] border-dashed rounded-[2rem] p-10 text-center transition-all ${isUploading ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-100 group-hover:bg-emerald-50 group-hover:border-emerald-200'}`}>
                {isUploading ? (
                  <div className="space-y-4">
                    <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="text-emerald-600 font-black text-xs uppercase tracking-widest">Analyzing Safety...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-white w-16 h-16 rounded-2xl shadow-md mx-auto flex items-center justify-center transition-transform group-hover:scale-110">
                      <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812-1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" strokeWidth="2.5"/><circle cx="12" cy="13" r="3" strokeWidth="2.5"/>
                      </svg>
                    </div>
                    <span className="block font-black text-slate-900">Upload Photo</span>
                  </div>
                )}
              </div>
            </label>

            {analysisResult && (
              <div className="mt-8 p-6 bg-emerald-50 rounded-[2rem] border border-emerald-100 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span className="text-emerald-700 font-black text-xs uppercase tracking-widest">AI Verified Safe</span>
                </div>
                <p className="text-slate-600 text-sm font-medium leading-relaxed">{analysisResult.advice}</p>
              </div>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Item Name</label>
            <input 
              required
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="e.g., Freshly Baked Sourdough"
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Category</label>
              <input 
                required
                type="text" 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                placeholder="e.g., Bakery"
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Quantity</label>
              <input 
                required
                type="text" 
                value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                placeholder="e.g., 10 loaves"
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Expiry Date</label>
            <input 
              required
              type="date" 
              value={formData.expiryDate}
              onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Description</label>
            <textarea 
              required
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Tell us more about the food..."
              className="w-full h-32 bg-slate-50 border border-slate-100 rounded-2xl p-4 text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-slate-900 text-white py-5 rounded-[1.5rem] font-black shadow-xl hover:bg-emerald-600 hover:scale-[1.02] active:scale-95 transition-all"
          >
            List Donation
          </button>
        </form>
      </div>
    </div>
  );
};

export default DonatePage;
