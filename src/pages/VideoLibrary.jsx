import { useEffect } from 'react';
import { useVideo } from '../hooks/useVideo';
import { useNavigate } from 'react-router-dom';
import VideoCard from '../components/VideoCard';
import FilterBar from '../components/FilterBar';

export default function VideoLibrary() {
  const navigate = useNavigate();
  const {
    videos,
    loading,
    error,
    filters,
    fetchVideos,
    updateFilters,
  } = useVideo();

  useEffect(() => {
    fetchVideos();
  }, [filters, fetchVideos]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Video Library</h1>
        <button
          onClick={() => navigate('/upload')}
          className="btn-primary"
        >
          + Upload Video
        </button>
      </div>

      <FilterBar filters={filters} onFilterChange={updateFilters} />

      {error && (
        <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600" />
        </div>
      ) : videos.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📭</div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-2">
            No videos found
          </h3>
          <p className="text-gray-600 mb-6">
            Start by uploading your first video
          </p>
          <button
            onClick={() => navigate('/upload')}
            className="btn-primary"
          >
            Upload Video
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <VideoCard key={video._id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
}
