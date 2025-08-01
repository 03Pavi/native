export interface VideoItem {
  id: string;
  title: string;
  url: string;
  author: string;
  duration?: string;
  thumbnail?: string;
}

export interface PlaybackQueue {
  autoplay: VideoItem | null;
  related: VideoItem[];
}
