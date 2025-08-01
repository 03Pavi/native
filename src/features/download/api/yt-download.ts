import { api } from "@/shared/api/axios-instance";

export const downloadYtVideo = async (video_id: string) => {
  const response = await api.get(`/download/${video_id}`);
  return response.data;
};
