import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Response handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

export const videoService = {
  uploadVideo: (formData) =>
    apiClient.post('/videos/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getVideos: (params) =>
    apiClient.get('/videos', { params }),
  getVideo: (videoId) =>
    apiClient.get(`/videos/${videoId}`),
  deleteVideo: (videoId) =>
    apiClient.delete(`/videos/${videoId}`),
  updateVideo: (videoId, data) =>
    apiClient.patch(`/videos/${videoId}`, data),
  streamVideo: (videoId, range) =>
    apiClient.get(`/videos/${videoId}/stream`, {
      headers: range ? { Range: range } : {},
      responseType: 'blob',
    }),
};

export default apiClient;
