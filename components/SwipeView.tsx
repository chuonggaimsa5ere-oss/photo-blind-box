
import React, { useState } from 'react';
import { Photo } from '../types';

interface SwipeViewProps {
  photos: Photo[];
  onSwipe: (photo: Photo, action: 'delete' | 'keep' | 'favorite' | 'later') => void;
  onClose: () => void;
}

const SwipeView: React.FC<SwipeViewProps> = ({ photos, onSwipe, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentPhoto = photos[currentIndex];

  const handleAction = (action: 'delete' | 'keep' | 'favorite' | 'later') => {
    if (!currentPhoto) return;
    onSwipe(currentPhoto, action);
    setCurrentIndex(prev => prev + 1);
  };

  if (!currentPhoto) {
    return (
      <div className="h-screen flex flex-col items-center justify-center px-6 text-center animate-in fade-in duration-700">
        <div className="size-24 rounded-full bg-primary/10 flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-primary text-5xl">check_circle</span>
        </div>
        <h2 className="text-2xl font-bold mb-2">太棒了！</h2>
        <p className="opacity-60 mb-8">所有待处理的照片都已清理完毕</p>
        <button 
          onClick={onClose}
          className="bg-primary text-background-dark font-bold px-8 py-3 rounded-full shadow-lg active:scale-95 transition-transform"
        >
          回到主页
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background-dark overflow-hidden select-none">
      {/* Header */}
      <header className="px-4 pt-4 pb-2 shrink-0">
        <div className="flex items-center justify-between mb-2">
          <button onClick={onClose} className="size-10 flex items-center justify-center rounded-full hover:bg-white/10">
            <span className="material-symbols-outlined">close</span>
          </button>
          <div className="text-center">
            <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold">照片清理中</span>
            <h2 className="text-lg font-bold leading-none">照片盲盒 #{currentIndex + 42}</h2>
          </div>
          <button className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/5 text-slate-400 hover:text-white transition-colors">
            <span className="material-symbols-outlined text-sm">undo</span>
            <span className="text-xs font-bold">撤销</span>
          </button>
        </div>
        
        <div className="px-2">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">相册扫描包 Alpha</p>
            <p className="text-xs font-bold text-primary">{currentIndex + 1} <span className="text-slate-500">/ {photos.length}</span></p>
          </div>
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${((currentIndex + 1) / photos.length) * 100}%` }}></div>
          </div>
        </div>
      </header>

      {/* Main Card Stack */}
      <main className="relative flex-1 flex items-center justify-center px-6 py-4 min-h-0">
        <div className="relative w-full max-w-sm aspect-[3/4] group h-full max-h-[60vh]">
          {/* Mock Stack Layers */}
          <div className="absolute inset-0 translate-y-4 scale-[0.9] opacity-20 rounded-[40px] bg-slate-800 border border-white/5 -z-10"></div>
          <div className="absolute inset-0 translate-y-2 scale-[0.95] opacity-40 rounded-[40px] bg-slate-800 border border-white/5 -z-10"></div>
          
          <div className="w-full h-full rounded-[40px] overflow-hidden glass-card relative shadow-2xl animate-in zoom-in-95 duration-300">
            <img 
              src={currentPhoto.url} 
              className="w-full h-full object-cover" 
              alt="Photo to clean"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none"></div>
            
            <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col gap-1 text-white">
              <span className="text-white/60 text-xs font-medium tracking-wide italic">拍摄于 • {currentPhoto.date}</span>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-white/50 text-sm">location_on</span>
                  <span className="text-sm font-semibold tracking-tight">{currentPhoto.location}</span>
                </div>
                <div className="px-2.5 py-1 rounded-lg border border-white/20 bg-white/10 backdrop-blur text-[10px] text-white font-bold uppercase tracking-widest shadow-lg">
                  {currentPhoto.size}
                </div>
              </div>
            </div>

            {/* Hint Overlays */}
            <div className="absolute top-10 left-10 rotate-[-12deg] px-6 py-3 border-4 border-red-500 rounded-2xl text-red-500 font-black text-3xl uppercase tracking-tighter opacity-0 group-hover:opacity-10 transition-opacity">
              删除
            </div>
            <div className="absolute top-10 right-10 rotate-[12deg] px-6 py-3 border-4 border-primary rounded-2xl text-primary font-black text-3xl uppercase tracking-tighter opacity-0 group-hover:opacity-10 transition-opacity">
              保留
            </div>
          </div>
        </div>
      </main>

      {/* Action Controls - Updated with curved bottom (arc) */}
      <footer className="px-4 pb-12 shrink-0">
        <div className="bg-[#242433]/80 backdrop-blur-3xl rounded-[48px] p-6 flex flex-col gap-6 shadow-2xl border border-white/5">
          <div className="grid grid-cols-4 gap-4">
            <ActionBtn icon="delete" label="删除" sub="左滑" color="red" onClick={() => handleAction('delete')} />
            <ActionBtn icon="star" label="收藏" sub="上滑" color="yellow" onClick={() => handleAction('favorite')} />
            <ActionBtn icon="schedule" label="稍后" sub="下滑" color="blue" onClick={() => handleAction('later')} />
            <ActionBtn icon="favorite" label="保留" sub="右滑" color="primary" onClick={() => handleAction('keep')} />
          </div>
          <div className="flex items-center justify-center gap-4 px-8">
            <div className="h-[1px] flex-1 bg-white/5"></div>
            <p className="text-[9px] text-white/20 font-bold uppercase tracking-[0.3em] whitespace-nowrap">滑动开始清理</p>
            <div className="h-[1px] flex-1 bg-white/5"></div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const ActionBtn: React.FC<{ icon: string, label: string, sub: string, color: string, onClick: () => void }> = ({ icon, label, sub, color, onClick }) => {
  const colorStyles: Record<string, string> = {
    red: 'border-red-500/20 text-red-500 bg-red-500/5 hover:bg-red-500/10 active:bg-red-500/20',
    yellow: 'border-yellow-500/20 text-yellow-500 bg-yellow-500/5 hover:bg-yellow-500/10 active:bg-yellow-500/20',
    blue: 'border-blue-500/20 text-blue-500 bg-blue-500/5 hover:bg-blue-500/10 active:bg-blue-500/20',
    primary: 'border-primary/20 text-primary bg-primary/5 hover:bg-primary/10 active:bg-primary/20',
  };

  return (
    <button onClick={onClick} className="flex flex-col items-center gap-2.5 group active:scale-90 transition-all">
      <div className={`size-14 rounded-full border flex items-center justify-center transition-all duration-300 shadow-inner ${colorStyles[color]}`}>
        <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400" }}>{icon}</span>
      </div>
      <div className="flex flex-col items-center gap-0.5">
        <span className="text-[11px] font-bold text-white/80 group-hover:text-white transition-colors">{label}</span>
        <span className="text-[8px] opacity-20 font-bold tracking-widest">{sub}</span>
      </div>
    </button>
  );
};

export default SwipeView;
