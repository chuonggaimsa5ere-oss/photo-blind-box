
import React, { useState, useEffect } from 'react';
import { AppRoute, Photo } from './types';
import { INITIAL_STATS, MOCK_PHOTOS } from './constants';
import { api, SyncAction } from './src/services/api';
import HomeView from './components/HomeView';
import SwipeView from './components/SwipeView';
import RecycleView from './components/RecycleView';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);
  const [stats, setStats] = useState(INITIAL_STATS);
  const [recycledPhotos, setRecycledPhotos] = useState<Photo[]>([]);
  const [pendingPhotos, setPendingPhotos] = useState<Photo[]>(MOCK_PHOTOS);

  // Persistence (Simulated) & API Sync
  useEffect(() => {
    const saved = localStorage.getItem('photo-box-recycled');
    if (saved) setRecycledPhotos(JSON.parse(saved));

    // Fetch initial stats from backend
    api.getStats().then(data => {
      if (data) {
        setStats(prev => ({
          ...prev,
          totalCleaned: data.total_cleaned,
          level: data.level,
          dailyProgress: data.daily_progress
        }));
      }
    });
  }, []);

  useEffect(() => {
    localStorage.setItem('photo-box-recycled', JSON.stringify(recycledPhotos));
  }, [recycledPhotos]);

  const handleSwipe = async (photo: Photo, action: 'delete' | 'keep' | 'favorite' | 'later') => {
    // 1. Optimistic UI Update
    if (action === 'delete') {
      setRecycledPhotos(prev => [...prev, photo]);
      setStats(prev => ({ ...prev, totalCleaned: prev.totalCleaned + 1 }));
    }
    setPendingPhotos(prev => prev.filter(p => p.id !== photo.id));

    // 2. Background Sync
    await api.syncActions([{
      id: photo.id,
      action: action,
      timestamp: Date.now()
    }]);
  };

  const handleRestore = async (photoId: string) => {
    const photo = recycledPhotos.find(p => p.id === photoId);
    if (photo) {
      setRecycledPhotos(prev => prev.filter(p => p.id !== photoId));
      setPendingPhotos(prev => [photo, ...prev]);

      // Sync restore action
      await api.syncActions([{
        id: photoId,
        action: 'restore',
        timestamp: Date.now()
      }]);
    }
  };

  const handlePermanentDelete = async (photoIds: string[]) => {
    // Optimistic UI update
    setRecycledPhotos(prev => prev.filter(p => !photoIds.includes(p.id)));

    // Call backend purge
    await api.purgeRecycleBin(photoIds);
  };

  const renderView = () => {
    switch (currentRoute) {
      case AppRoute.HOME:
        return <HomeView stats={stats} onStart={() => setCurrentRoute(AppRoute.SWIPE)} />;
      case AppRoute.SWIPE:
        return (
          <SwipeView
            photos={pendingPhotos}
            onSwipe={handleSwipe}
            onClose={() => setCurrentRoute(AppRoute.HOME)}
          />
        );
      case AppRoute.RECYCLE:
        return (
          <RecycleView
            photos={recycledPhotos}
            onRestore={handleRestore}
            onDelete={handlePermanentDelete}
            onClose={() => setCurrentRoute(AppRoute.HOME)}
          />
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center h-screen">
            <h2 className="text-2xl font-bold mb-4 opacity-50 uppercase tracking-widest">Coming Soon</h2>
            <button
              onClick={() => setCurrentRoute(AppRoute.HOME)}
              className="bg-primary/20 text-primary border border-primary/30 px-6 py-2 rounded-full font-bold"
            >
              返回首页
            </button>
          </div>
        );
    }
  };

  const shouldShowNav = ![AppRoute.SWIPE, AppRoute.RECYCLE].includes(currentRoute);

  return (
    <div className="min-h-screen bg-background-dark text-white selection:bg-primary/30">
      <main className={shouldShowNav ? "pb-32" : ""}>
        {renderView()}
      </main>

      {shouldShowNav && (
        <BottomNav
          currentRoute={currentRoute}
          setRoute={setCurrentRoute}
          recycledCount={recycledPhotos.length}
        />
      )}
    </div>
  );
};

export default App;
