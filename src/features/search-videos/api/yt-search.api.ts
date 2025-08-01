import { api } from '@/shared/api/axios-instance';

export const searchVideos = async (query: string, limit: string | number): Promise<any[]> => {
  const response = await api.get(`/search?q=${query}&limit=${limit}`);
  return response.data;
};

export const trendingVideos = async (): Promise<any[]> => {
  const response = await api.get(`/trendings`);
  return response.data;
};
