import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useVideo } from '../hooks/useVideo';
import VideoPlayer from '../components/VideoPlayer';
import ProcessingStatus from '../components/ProcessingStatus';
import { formatDate } from '../utils/helpers';

export default function VideoDetail() {
  const { videoId } = useParams();
  const { selectedVideo, loading, error, getVideo } = useVideo();

  useEffect(() => {
    if (videoId) {
      getVideo(videoId);
    }
  }, [videoId, getVideo]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
        {error}
      </div>
    );
  }

  if (!selectedVideo) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Video not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-3xl font-bold mb-4">{selectedVideo.title}</h1>
        <p className="text-gray-600 mb-4">{selectedVideo.description}</p>

        <VideoPlayer video={selectedVideo} />

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-gray-50 rounded">
            <p className="text-sm text-gray-600">Uploaded</p>
            <p className="font-semibold">
              {formatDate(selectedVideo.createdAt)}
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded">
            <p className="text-sm text-gray-600">Status</p>
            <p className="font-semibold capitalize">{selectedVideo.status}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded">
            <p className="text-sm text-gray-600">Sensitivity</p>
            <p className="font-semibold capitalize">
              {selectedVideo.sensitivityStatus || 'Pending'}
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded">
            <p className="text-sm text-gray-600">Duration</p>
            <p className="font-semibold">{selectedVideo.duration || 'N/A'}</p>
          </div>
        </div>
      </div>

      <ProcessingStatus video={selectedVideo} />
    </div>
  );
}
