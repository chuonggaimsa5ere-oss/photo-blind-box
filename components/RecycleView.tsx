
import React, { useState } from 'react';
import { Photo } from '../types';

interface RecycleViewProps {
  photos: Photo[];
  onRestore: (id: string) => void;
  onDelete: (ids: string[]) => void;
  onClose: () => void;
}

const RecycleView: React.FC<RecycleViewProps> = ({ photos, onRestore, onDelete, onClose }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const totalSize = photos.reduce((acc, p) => acc + p.sizeBytes, 0);
  const totalSizeFormatted = (totalSize / (1024 * 1024)).toFixed(1) + ' MB';

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === photos.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(photos.map(p => p.id));
    }
  };

  const handleDeletePermanent = () => {
    if (selectedIds.length === 0) return;
    if (confirm(`确定要永久删除这 ${selectedIds.length} 张照片吗？此操作不可撤销。`)) {
      onDelete(selectedIds);
      setSelectedIds([]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col animate-in slide-in-from-bottom duration-500">
      <header className="sticky top-0 z-50 bg-background-dark/80 backdrop-blur-xl border-b border-white/10 px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={onClose} 
              className="size-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors shrink-0"
              aria-label="返回首页"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold tracking-tight">回收库 ({photos.length})</h1>
              <p className="text-[10px] font-bold text-primary flex items-center gap-1 opacity-80 uppercase tracking-widest">
                <span className="material-symbols-outlined text-[12px]">database</span>
                {totalSizeFormatted} 待清理
              </p>
            </div>
          </div>
          <button 
            onClick={handleSelectAll}
            className="bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-white text-xs font-bold tracking-wide hover:bg-white/10 active:scale-95 transition-all"
          >
            {selectedIds.length === photos.length ? '取消全选' : '全选'}
          </button>
        </div>
        <div className="flex gap-2 px-2 overflow-x-auto no-scrollbar">
          <button className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 text-primary text-xs font-bold">
            <span className="material-symbols-outlined text-sm">sort</span> 按日期
          </button>
          <button className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 text-white/70 text-xs font-bold">
            <span className="material-symbols-outlined text-sm">straighten</span> 按大小
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 pb-48">
        {photos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            <div className="size-48 bg-primary/5 rounded-full flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-primary/30 text-7xl">auto_awesome</span>
            </div>
            <h3 className="text-xl font-bold mb-2">你的回收库空空如也</h3>
            <p className="opacity-50 mb-8 max-w-[240px]">所有的照片都已整理完毕，相册保持得非常整洁。</p>
            <button 
              onClick={onClose}
              className="bg-primary text-background-dark px-8 py-3 rounded-full font-bold tracking-widest text-sm shadow-lg shadow-primary/20 active:scale-95 transition-transform"
            >
              继续清理
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {photos.map(photo => (
              <div 
                key={photo.id} 
                onClick={() => toggleSelect(photo.id)}
                className="relative aspect-square rounded-2xl overflow-hidden glass-card cursor-pointer group"
              >
                <img src={photo.url} className="w-full h-full object-cover transition-transform group-hover:scale-105" alt="" />
                <div className={`absolute top-2 right-2 size-6 rounded-full border-2 border-white/50 flex items-center justify-center transition-colors ${selectedIds.includes(photo.id) ? 'bg-primary border-primary shadow-lg' : 'bg-black/40'}`}>
                  {selectedIds.includes(photo.id) && <span className="material-symbols-outlined text-white text-[16px] font-bold">check</span>}
                </div>
                {photo.type === 'blur' && (
                  <div className="absolute bottom-2 left-2 bg-black/60 px-1.5 py-0.5 rounded text-[8px] font-bold text-orange-400">
                    模糊
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>

      {photos.length > 0 && (
        <nav className="fixed bottom-0 left-0 right-0 p-6 pb-12 bg-background-dark/95 backdrop-blur-2xl border-t border-white/5 z-50">
          <div className="flex gap-4 max-w-lg mx-auto">
            <button 
              onClick={() => {
                photos.forEach(p => onRestore(p.id));
                setSelectedIds([]);
              }}
              className="flex-1 flex flex-col items-center justify-center gap-1 h-16 rounded-[24px] bg-white/5 border border-white/10 text-white/90 hover:bg-white/10 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-xl">settings_backup_restore</span>
              <span className="text-[10px] font-bold tracking-widest uppercase">还原全部</span>
            </button>
            <button 
              onClick={handleDeletePermanent}
              disabled={selectedIds.length === 0}
              className={`flex-[2] flex items-center justify-center gap-3 h-16 rounded-[24px] transition-all ${selectedIds.length > 0 ? 'bg-danger text-white shadow-xl shadow-danger/20 active:scale-95' : 'bg-white/5 text-white/10'}`}
            >
              <span className="material-symbols-outlined font-bold">delete_forever</span>
              <span className="text-base font-bold tracking-widest uppercase">永久删除 {selectedIds.length > 0 && `(${selectedIds.length})`}</span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
};

export default RecycleView;
