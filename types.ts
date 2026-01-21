
export interface Photo {
  id: string;
  url: string;
  date: string;
  location: string;
  size: string;
  sizeBytes: number;
  type: 'blur' | 'duplicate' | 'normal';
}

export enum AppRoute {
  HOME = 'home',
  SWIPE = 'swipe',
  RECYCLE = 'recycle',
  SETTINGS = 'settings',
  STATS = 'stats'
}

export interface UserStats {
  level: number;
  totalCleaned: number;
  dailyProgress: number; // 0-100
}
