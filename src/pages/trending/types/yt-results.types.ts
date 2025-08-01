export interface TrendingVideoItem {
  id: string;
  title: string;
  thumbnail: {
    url: string;
  };
  channel: {
    name: string;
  };
  views: number;
  uploadedAt: string;
  duration: string;
}
