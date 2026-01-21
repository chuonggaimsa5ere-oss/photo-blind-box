
import React from 'react';
import { UserStats } from '../types';

interface HomeViewProps {
  stats: UserStats;
  onStart: () => void;
}

const HomeView: React.FC<HomeViewProps> = ({ stats, onStart }) => {
  return (
    <div className="px-6 animate-in fade-in duration-500 max-w-lg mx-auto">
      <nav className="sticky top-0 z-50 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
            <span className="material-symbols-outlined text-primary">auto_fix_high</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">照片盲盒</h1>
        </div>
        <button className="size-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
          <span className="material-symbols-outlined">settings</span>
        </button>
      </nav>

      <header className="mb-8">
        <div className="flex items-center justify-between gap-4 glass-card p-5 rounded-[24px]">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="relative shrink-0">
              <div className="size-16 rounded-full border-2 border-primary/50 p-1">
                <img 
                  src="https://picsum.photos/seed/user123/200" 
                  className="size-full rounded-full object-cover" 
                  alt="Avatar"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 bg-primary text-background-dark text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">
                PRO
              </div>
            </div>
            <div className="flex flex-col min-w-0">
              <p className="text-xs font-medium text-primary uppercase tracking-widest leading-none mb-1">清理达人</p>
              <h2 className="text-xl font-bold truncate">阿历克斯</h2>
              <p className="text-xs opacity-40 mt-0.5">等级 {stats.level} • 已清理 {stats.totalCleaned.toLocaleString()}</p>
            </div>
          </div>
          
          {/* Circular Progress with Fix for Distortion and Overflow */}
          <div className="relative size-16 shrink-0 flex items-center justify-center bg-white/5 rounded-full">
            <svg className="size-14 -rotate-90" viewBox="0 0 64 64">
              <circle 
                className="text-white/5" 
                cx="32" cy="32" r="28" 
                fill="transparent" 
                stroke="currentColor" 
                strokeWidth="5"
              />
              <circle 
                className="text-primary transition-all duration-1000" 
                cx="32" cy="32" r="28" 
                fill="transparent" 
                stroke="currentColor" 
                strokeLinecap="round" 
                strokeWidth="5"
                strokeDasharray="175.9"
                strokeDashoffset={175.9 * (1 - stats.dailyProgress / 100)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[11px] font-bold leading-none">{stats.dailyProgress}%</span>
              <span className="text-[7px] mt-0.5 opacity-40 font-bold uppercase tracking-tighter">今日进度</span>
            </div>
          </div>
        </div>
      </header>

      <section className="mb-8">
        <div className="relative group cursor-pointer" onClick={onStart}>
          <div className="absolute -inset-1 bg-primary/20 rounded-3xl blur-2xl group-hover:bg-primary/40 transition duration-500"></div>
          <div className="relative hero-gradient rounded-[32px] p-8 flex flex-col items-center text-center overflow-hidden h-72 justify-center shadow-2xl">
            {/* Background elements to match screenshot */}
            <div className="absolute top-4 right-8 opacity-10">
              <span className="material-symbols-outlined text-[100px]">inventory_2</span>
            </div>
            <div className="absolute bottom-4 left-4 size-16 border-2 border-white/10 rounded-2xl rotate-12"></div>
            <div className="absolute top-12 left-10 size-8 border-2 border-white/20 rounded-full"></div>
            
            <div className="z-10 flex flex-col items-center">
              <div className="mb-5 inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-[10px] font-bold uppercase tracking-[0.2em]">
                <span className="material-symbols-outlined text-sm">stars</span> 每日特供
              </div>
              <h3 className="text-3xl font-bold text-white mb-3 leading-tight tracking-tight">开启盲盒清理</h3>
              <p className="text-white/70 text-sm mb-8 max-w-[200px] leading-relaxed">发现隐藏的回忆，一键滑动清理指尖负担。</p>
              <button className="bg-white text-background-dark font-black px-10 py-3.5 rounded-full flex items-center gap-2 shadow-2xl active:scale-95 transition-all">
                立即开始 <span className="material-symbols-outlined text-lg">play_arrow</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <div className="flex items-center justify-between mb-5 px-1">
          <h3 className="text-lg font-bold tracking-tight">清理模式</h3>
          <span className="text-primary text-sm font-bold cursor-pointer hover:underline">查看全部</span>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <ModeItem 
            icon="bolt" 
            color="orange" 
            title="快速清理" 
            desc="移除模糊照片及截图" 
            meta="240 MB" 
            metaLabel="可节省" 
          />
          <ModeItem 
            icon="content_copy" 
            color="blue" 
            title="相似照片" 
            desc="发现 42 组重复内容" 
            badge="42" 
          />
          <ModeItem 
            icon="history" 
            color="purple" 
            title="旧日回忆" 
            desc="重温 3 年前的精彩瞬间" 
            hasArrow 
          />
        </div>
      </section>
    </div>
  );
};

const ModeItem: React.FC<{
  icon: string;
  color: string;
  title: string;
  desc: string;
  meta?: string;
  metaLabel?: string;
  badge?: string;
  hasArrow?: boolean;
}> = ({ icon, color, title, desc, meta, metaLabel, badge, hasArrow }) => {
  const colorMap: Record<string, string> = {
    orange: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    blue: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    purple: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  };
  
  const textColorMap: Record<string, string> = {
    orange: 'text-orange-500',
    blue: 'text-blue-500',
    purple: 'text-purple-500',
  };

  return (
    <div className="flex items-center gap-4 p-4 rounded-[24px] glass-card border-white/5 hover:bg-white/5 active:scale-[0.98] transition-all cursor-pointer">
      <div className={`size-14 rounded-2xl border ${colorMap[color]} flex items-center justify-center shrink-0 shadow-inner`}>
        <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-sm tracking-tight">{title}</h4>
        <p className="text-[11px] opacity-40 mt-0.5 truncate">{desc}</p>
      </div>
      <div className="shrink-0 flex items-center gap-2">
        {meta && (
          <div className="text-right">
            <p className={`text-xs font-black ${textColorMap[color]}`}>{meta}</p>
            <p className="text-[9px] opacity-30 font-bold uppercase tracking-tighter">{metaLabel}</p>
          </div>
        )}
        {badge && (
          <div className="bg-primary text-background-dark text-[10px] font-black size-6 rounded-full flex items-center justify-center shadow-lg shadow-primary/20">
            {badge}
          </div>
        )}
        {hasArrow && (
          <span className="material-symbols-outlined opacity-20">chevron_right</span>
        )}
      </div>
    </div>
  );
};

export default HomeView;
