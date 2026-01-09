import { useNavigate } from 'react-router-dom';

export default function Dashboard({ user, videos }) {
  const navigate = useNavigate();

  const stats = {
    total: videos.length,
    completed: videos.filter((v) => v.status === 'completed').length,
    processing: videos.filter((v) => v.status === 'processing').length,
    safe: videos.filter((v) => v.sensitivityScore !== null && v.sensitivityScore < 0.5).length,
  };

  const recentVideos = videos.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome to VideoStream</h1>
          <p className="text-gray-600">Upload and stream your video content with sensitivity analysis</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <p className="text-sm text-gray-600 mb-2">Total Videos</p>
          <p className="text-4xl font-bold text-sky-600">{stats.total}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-2">Processing</p>
          <p className="text-4xl font-bold text-blue-600">{stats.processing}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-2">Completed</p>
          <p className="text-4xl font-bold text-green-600">{stats.completed}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-2">Safe Content</p>
          <p className="text-4xl font-bold text-emerald-600">{stats.safe}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => navigate('/upload')}
          className="card hover:shadow-lg transition-shadow text-left"
        >
          <div className="text-4xl mb-3">📹</div>
          <h3 className="font-bold text-lg mb-1">Upload New Video</h3>
          <p className="text-sm text-gray-600">Add a new video for processing</p>
        </button>

        <button
          onClick={() => navigate('/videos')}
          className="card hover:shadow-lg transition-shadow text-left"
        >
          <div className="text-4xl mb-3">📚</div>
          <h3 className="font-bold text-lg mb-1">View Library</h3>
          <p className="text-sm text-gray-600">Browse all your videos</p>
        </button>
      </div>

      {/* Recent Videos */}
      {recentVideos.length > 0 && (
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Recent Videos</h2>
          <div className="space-y-3">
            {recentVideos.map((video) => (
              <div
                key={video._id}
                onClick={() => navigate(`/videos/${video._id}`)}
                className="flex items-center justify-between p-3 bg-gray-50 rounded hover:bg-gray-100 cursor-pointer transition"
              >
                <div className="flex-1">
                  <h4 className="font-medium">{video.title}</h4>
                  <p className="text-sm text-gray-600">
                    Status: <span className="capitalize font-semibold">{video.status}</span>
                  </p>
                </div>
                <div className="text-right">
                  {video.sensitivityScore !== null && (
                    <p className="text-sm">
                      {video.sensitivityScore < 0.5 ? '🟢 Safe' : '🚩 Flagged'}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
