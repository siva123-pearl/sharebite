
import React, { useState } from 'react';
import { Search, UserCircle, SlidersHorizontal, X, ChevronDown, ChefHat } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentView: string;
  setView: (view: string) => void;
  role: string;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView, role }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Home', view: 'landing' },
    { name: 'Dashboard', view: 'dashboard' },
    { name: 'Live Map', view: 'map' },
    { name: 'Orders', view: 'orders' },
    { name: 'Donate', view: 'donate' },
  ];

  const sideMenuLinks = [
    { name: 'Explore Dashboard', view: 'dashboard' },
    { name: 'Live Impact Data', view: 'impact' },
    { name: 'Global Map', view: 'map' },
    { name: 'Food Hotels', view: 'hotels' },
    { name: 'Donate Surplus', view: 'donate' },
    { name: 'About ShareBite', view: 'landing' },
  ];

  return (
    <>
      {/* Fixed Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-xl h-20 flex items-center">
        <div className="w-full px-6 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setView('landing')}
              className="flex items-center gap-3 group"
            >
              <div className="bg-emerald-500 p-2 rounded-xl text-white shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
                <ChefHat className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter">ShareBite</span>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button 
                  key={link.view}
                  onClick={() => setView(link.view)}
                  className={`text-sm font-bold uppercase tracking-widest transition-all ${currentView === link.view ? 'text-emerald-400' : 'text-slate-300 hover:text-emerald-400'}`}
                >
                  {link.name}
                </button>
              ))}
              
              {/* Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-1 text-sm font-bold uppercase tracking-widest text-slate-300 hover:text-emerald-400 transition-all"
                >
                  More <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.ul 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-4 w-56 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl py-3 z-50 overflow-hidden"
                    >
                      <li><button onClick={() => { setView('impact'); setIsDropdownOpen(false); }} className="w-full text-left px-6 py-3 text-sm font-bold text-slate-200 hover:bg-emerald-500/10 hover:text-emerald-400 transition-colors">Impact Analytics</button></li>
                      <li><button onClick={() => { setView('hotels'); setIsDropdownOpen(false); }} className="w-full text-left px-6 py-3 text-sm font-bold text-slate-200 hover:bg-emerald-500/10 hover:text-emerald-400 transition-colors">Food Hotels</button></li>
                      <li className="border-t border-slate-800 my-2"></li>
                      <li><button className="w-full text-left px-6 py-3 text-sm font-bold text-slate-200 hover:bg-emerald-500/10 hover:text-emerald-400 transition-colors">Safety Protocol</button></li>
                      <li><button className="w-full text-left px-6 py-3 text-sm font-bold text-slate-200 hover:bg-emerald-500/10 hover:text-emerald-400 transition-colors">Partner Network</button></li>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            {/* Search Form */}
            <form className="hidden xl:flex items-center gap-3" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="search" 
                  placeholder="Search surplus..." 
                  className="pl-12 pr-6 py-2.5 bg-slate-800 border-none rounded-xl text-sm font-medium text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500/20 w-64 transition-all"
                />
              </div>
              <button type="submit" className="px-6 py-2.5 border-2 border-emerald-500 text-emerald-400 rounded-xl text-sm font-black hover:bg-emerald-500/10 transition-colors">
                Search
              </button>
            </form>

            <div className="flex items-center gap-6">
              <button 
                onClick={() => setView('login')}
                className={`flex items-center gap-2 text-sm font-black uppercase tracking-widest transition-colors group ${currentView === 'login' ? 'text-emerald-400' : 'text-slate-200 hover:text-emerald-400'}`}
              >
                <span>log in</span>
                <UserCircle className="w-7 h-7 group-hover:scale-110 transition-transform" />
              </button>

              <button 
                onClick={() => setIsMenuOpen(true)}
                className="p-2.5 text-slate-200 hover:bg-slate-800 rounded-xl transition-colors"
              >
                <SlidersHorizontal className="w-7 h-7" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer to prevent content overlap with fixed header */}
      <div className="h-20"></div>

      {/* Side Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60]"
            />
            <motion.nav 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-10 flex items-center justify-between border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="bg-emerald-500 p-2 rounded-xl text-white">
                    <ChefHat className="w-6 h-6" />
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 tracking-tighter">ShareBite</h2>
                </div>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-3 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-10 h-10 text-slate-900" />
                </button>
              </div>

              <ul className="flex-1 overflow-y-auto p-10 space-y-8">
                {sideMenuLinks.map((link, idx) => (
                  <li key={idx}>
                    <button 
                      onClick={() => { setView(link.view); setIsMenuOpen(false); }}
                      className="text-5xl font-black text-slate-900 hover:text-emerald-600 transition-all hover:translate-x-4 block text-left leading-none"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="p-10 border-t border-slate-100 bg-slate-50">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex gap-6">
                    <button onClick={() => { setView('landing'); setIsMenuOpen(false); }} className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center hover:scale-110 transition-transform">
                      <Search className="w-7 h-7 text-slate-900" />
                    </button>
                    <button onClick={() => { setView('login'); setIsMenuOpen(false); }} className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center hover:scale-110 transition-transform">
                      <UserCircle className="w-7 h-7 text-slate-900" />
                    </button>
                  </div>
                  <div className="flex gap-6">
                    <button onClick={() => setIsMenuOpen(false)} className="w-14 h-14 bg-white rounded-2xl shadow-md flex items-center justify-center hover:scale-110 transition-transform">
                      <SlidersHorizontal className="w-7 h-7 text-slate-900" />
                    </button>
                  </div>
                </div>
                <p className="text-xs font-black uppercase tracking-widest text-slate-400">© 2024 SHAREBITE PROTOCOL • VERIFIED NODE</p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
