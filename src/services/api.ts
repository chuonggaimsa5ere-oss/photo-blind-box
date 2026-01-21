import { Photo } from '../types';

const API_BASE_URL = 'http://localhost:8000/api/v1';

export interface SyncAction {
  id: string;
  action: 'delete' | 'keep' | 'favorite' | 'later' | 'restore' | 'purge';
  timestamp: number;
}

export const api = {
  getStats: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/user/stats`);
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      return null;
    }
  },

  syncActions: async (actions: SyncAction[]) => {
    try {
      const response = await fetch(`${API_BASE_URL}/sync/actions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ actions }),
      });
      return await response.json();
    } catch (error) {
      console.error('Failed to sync actions:', error);
      return null;
    }
  },

  getRecycleBin: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/recycle-bin`);
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch recycle bin:', error);
      return { ids: [] };
    }
  },

  purgeRecycleBin: async (ids: string[]) => {
    try {
      const response = await fetch(`${API_BASE_URL}/recycle-bin/purge`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ids }),
      });
      return await response.json();
    } catch (error) {
      console.error('Failed to purge recycle bin:', error);
      return { ids: [] };
    }
  }
};
