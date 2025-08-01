import { useState } from 'react';
import { searchVideos, trendingVideos } from '../api/yt-search.api';
import { TrendingVideoItem } from '@/pages/trending/types/yt-results.types';

export const useTrending = () => {
  const [results, setResults] = useState<TrendingVideoItem[]>([]);
  const [loading, setLoading] = useState(false);

  const listTrendings = async () => {
    setLoading(true);
    try {
      const data = await trendingVideos();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, listTrendings, setResults };
};
