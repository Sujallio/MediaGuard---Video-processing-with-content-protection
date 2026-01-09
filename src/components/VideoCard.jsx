import { useNavigate } from 'react-router-dom';
import { formatDate, getStatusIcon } from '../utils/helpers';
import { videoService } from '../services/api';
import { useState } from 'react';

export default function VideoCard({ video }) {
  const navigate = useNavigate();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this video?')) {
      setIsDeleting(true);
      try {
        await videoService.deleteVideo(video._id);
        window.location.reload();
      } catch (error) {
        console.error('Failed to delete video:', error);
        setIsDeleting(false);
      }
    }
  };

  const isSafe =
    video.sensitivityScore !== null &&
    video.sensitivityScore < 0.5;

  return (
    <div
      onClick={() => navigate(`/videos/${video._id}`)}
      className="card cursor-pointer hover:shadow-lg transition-shadow transform hover:scale-105 duration-200"
    >
      {/* Thumbnail */}
      <div className="relative mb-4 bg-gray-200 rounded-lg overflow-hidden h-40">
        <div className="w-full h-full flex items-center justify-center text-4xl bg-gray-300">
          📹
        </div>
        <div className="absolute top-2 right-2">
          <span className="inline-block px-2 py-1 text-xs font-semibold text-white rounded capitalize" style={{
            backgroundColor: video.status === 'completed' ? '#10b981' : video.status === 'processing' ? '#3b82f6' : '#f59e0b'
          }}>
            {video.status}
          </span>
        </div>
      </div>

      {/* Title */}
      <h3 className="font-bold text-lg mb-2 line-clamp-2">{video.title}</h3>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
        {video.description || 'No description'}
      </p>

      {/* Metadata */}
      <div className="text-xs text-gray-500 space-y-1 mb-4">
        <p>Uploaded: {formatDate(video.createdAt)}</p>
        {video.duration && <p>Duration: {video.duration}</p>}
      </div>

      {/* Sensitivity Badge */}
      {video.sensitivityScore !== null && (
        <div className="mb-4 p-2 rounded-lg text-center" style={{
          backgroundColor: isSafe ? '#d1fae5' : '#fee2e2',
          color: isSafe ? '#065f46' : '#991b1b'
        }}>
          <p className="text-xs font-semibold">
            {getStatusIcon(isSafe ? 'safe' : 'flagged')} {isSafe ? 'Safe Content' : 'Flagged Content'}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={() => navigate(`/videos/${video._id}`)}
          className="flex-1 btn-primary text-sm py-1"
        >
          View
        </button>
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="flex-1 btn-danger text-sm py-1 disabled:opacity-50"
        >
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  );
}
