import { useState } from 'react';
import { searchVideos } from '../api/yt-search.api';
import { VideoItem } from '@/pages/home/types/yt-results.types';

export const useVideoSearch = () => {
  const [results, setResults] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(false);

  const onSearch = async (query: string, limit: number | string) => {
    setLoading(true);
    try {
      const data = await searchVideos(query, limit);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, onSearch, setResults };
};
