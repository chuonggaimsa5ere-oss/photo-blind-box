
import React from 'react';
import { AppRoute } from '../types';

interface BottomNavProps {
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
  recycledCount: number;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentRoute, setRoute, recycledCount }) => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-50">
      {/* Background Arc Effect */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent -mb-6 pointer-events-none"></div>
      
      <div className="relative bg-[#1a1a24]/90 backdrop-blur-3xl border border-white/10 rounded-[40px] px-2 py-3 flex items-center justify-between shadow-[0_30px_60px_-12px_rgba(0,0,0,0.6)]">
        <NavItem 
          active={currentRoute === AppRoute.HOME} 
          onClick={() => setRoute(AppRoute.HOME)} 
          icon="home" 
          label="首页" 
        />
        <NavItem 
          active={currentRoute === AppRoute.SWIPE} 
          onClick={() => setRoute(AppRoute.SWIPE)} 
          icon="auto_fix_high" 
          label="整理" 
        />
        
        {/* Floating Action Recycle Button */}
        <div className="relative px-2">
          <button 
            onClick={() => setRoute(AppRoute.RECYCLE)}
            className="group relative"
          >
            <div className={`size-16 -mt-10 rounded-full flex items-center justify-center transition-all duration-300 transform active:scale-90 ${currentRoute === AppRoute.RECYCLE ? 'bg-primary shadow-[0_12px_30px_rgba(0,214,168,0.5)]' : 'bg-danger shadow-[0_12px_30px_rgba(255,77,77,0.4)]'}`}>
              <span className="material-symbols-outlined text-white text-3xl font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>delete</span>
            </div>
            
            {recycledCount > 0 && (
              <div className="absolute -top-11 -right-1 bg-white text-danger text-[10px] font-black size-5 rounded-full border-2 border-danger flex items-center justify-center shadow-lg animate-bounce">
                {recycledCount}
              </div>
            )}
          </button>
        </div>

        <NavItem 
          active={currentRoute === AppRoute.STATS} 
          onClick={() => setRoute(AppRoute.STATS)} 
          icon="bar_chart_4_bars" 
          label="成就" 
        />
        <NavItem 
          active={currentRoute === AppRoute.SETTINGS} 
          onClick={() => setRoute(AppRoute.SETTINGS)} 
          icon="settings" 
          label="设置" 
        />
      </div>
    </div>
  );
};

const NavItem: React.FC<{ active: boolean, onClick: () => void, icon: string, label: string }> = ({ active, onClick, icon, label }) => {
  return (
    <button 
      onClick={onClick}
      className={`flex-1 flex flex-col items-center gap-1 transition-all duration-300 ${active ? 'text-primary' : 'text-white/30 hover:text-white/50'}`}
    >
      <div className={`size-10 rounded-full flex items-center justify-center transition-colors ${active ? 'bg-primary/10' : ''}`}>
        <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}>{icon}</span>
      </div>
      <span className={`text-[10px] font-bold tracking-tight ${active ? 'opacity-100' : 'opacity-60'}`}>{label}</span>
    </button>
  );
};

export default BottomNav;
