
import { Photo } from './types';

export const MOCK_PHOTOS: Photo[] = [
  {
    id: '1',
    url: 'https://picsum.photos/seed/photo1/800/1200',
    date: '2023年8月12日',
    location: '旧金山, 加利福尼亚州',
    size: '4.2 MB',
    sizeBytes: 4404019,
    type: 'normal'
  },
  {
    id: '2',
    url: 'https://picsum.photos/seed/photo2/800/1200',
    date: '2024年1月5日',
    location: '上海, 中国',
    size: '2.1 MB',
    sizeBytes: 2202009,
    type: 'blur'
  },
  {
    id: '3',
    url: 'https://picsum.photos/seed/photo3/800/1200',
    date: '2023年12月25日',
    location: '东京, 日本',
    size: '3.8 MB',
    sizeBytes: 3984588,
    type: 'duplicate'
  },
  {
    id: '4',
    url: 'https://picsum.photos/seed/photo4/800/1200',
    date: '2023年11月10日',
    location: '纽约, 美国',
    size: '5.5 MB',
    sizeBytes: 5767168,
    type: 'normal'
  },
  {
    id: '5',
    url: 'https://picsum.photos/seed/photo5/800/1200',
    date: '2024年2月14日',
    location: '巴黎, 法国',
    size: '1.2 MB',
    sizeBytes: 1258291,
    type: 'blur'
  }
];

export const INITIAL_STATS = {
  level: 24,
  totalCleaned: 12402,
  dailyProgress: 65
};
