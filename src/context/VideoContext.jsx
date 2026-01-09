import { createContext, useState, useCallback } from 'react';

export const VideoContext = createContext();

export const VideoProvider = ({ children }) => {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    status: null,
    searchQuery: '',
  });

  const fetchVideos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const query = new URLSearchParams();
      if (filters.status) query.append('status', filters.status);
      if (filters.searchQuery) query.append('search', filters.searchQuery);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/videos?${query}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch videos');
      }

      const data = await response.json();
      setVideos(data.videos || []);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const getVideo = useCallback(async (videoId) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/videos/${videoId}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch video');
      }

      const data = await response.json();
      setSelectedVideo(data.video);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteVideo = useCallback(async (videoId) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/videos/${videoId}`,
        {
          method: 'DELETE',
        }
      );

      if (!response.ok) {
        throw new Error('Failed to delete video');
      }

      setVideos((prev) => prev.filter((v) => v._id !== videoId));
      return { success: true };
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  return (
    <VideoContext.Provider
      value={{
        videos,
        selectedVideo,
        loading,
        error,
        filters,
        fetchVideos,
        getVideo,
        deleteVideo,
        updateFilters,
      }}
    >
      {children}
    </VideoContext.Provider>
  );
};
