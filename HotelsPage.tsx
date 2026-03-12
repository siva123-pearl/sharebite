
import React from 'react';

interface HotelsPageProps {
  hotels: any[];
  onBack: () => void;
  isLoading: boolean;
  onRefresh: () => void;
}

const HotelsPage: React.FC<HotelsPageProps> = ({ hotels, onBack, isLoading, onRefresh }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Nearby Food Hotels</h2>
          <p className="text-slate-500 font-medium">Verified restaurants and eateries with potential surplus food availability.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={onRefresh}
            disabled={isLoading}
            className="bg-emerald-50 text-emerald-600 px-6 py-3 rounded-2xl font-bold hover:bg-emerald-100 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isLoading ? <div className="w-4 h-4 border-2 border-emerald-600/20 border-t-emerald-600 rounded-full animate-spin"></div> : <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
            Refresh List
          </button>
          <button 
            onClick={onBack}
            className="bg-slate-100 text-slate-600 px-6 py-3 rounded-2xl font-bold hover:bg-slate-200 transition-all"
          >
            Back
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {hotels.map((hotel, idx) => (
          <div key={idx} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all p-8 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-[5rem] -z-10 transition-transform group-hover:scale-110"></div>
            <div className="bg-white w-14 h-14 rounded-2xl shadow-md flex items-center justify-center mb-6 border border-slate-50">
              <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeWidth="2"/>
              </svg>
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">{hotel.name}</h3>
            <p className="text-slate-500 text-sm font-medium mb-6">Partner since 2023 • Verified Surplus Provider</p>
            <div className="flex items-center justify-between pt-6 border-t border-slate-50">
              <a 
                href={hotel.uri} 
                target="_blank" 
                className="text-emerald-600 font-black text-xs uppercase tracking-widest hover:text-emerald-700 flex items-center gap-2"
              >
                View on Maps 
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
              <button className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold text-xs hover:bg-emerald-600 transition-all">
                Contact
              </button>
            </div>
          </div>
        ))}
        {hotels.length === 0 && !isLoading && (
          <div className="col-span-full py-20 text-center space-y-4">
            <div className="text-6xl">🏨</div>
            <h3 className="text-xl font-black text-slate-900">No hotels found nearby</h3>
            <p className="text-slate-500 max-w-xs mx-auto">Try refreshing the list or ensuring your location is enabled.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HotelsPage;
