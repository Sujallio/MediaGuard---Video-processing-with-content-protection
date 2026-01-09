import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateVideoFile } from '../utils/helpers';
import { videoService } from '../services/api';

export default function Upload() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    video: null,
  });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateVideoFile(file);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setFormData((prev) => ({
      ...prev,
      video: file,
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title.trim()) {
      setError('Please enter a video title');
      return;
    }

    if (!formData.video) {
      setError('Please select a video file');
      return;
    }

    setUploading(true);

    try {
      const data = new FormData();
      data.append('video', formData.video);
      data.append('title', formData.title.trim());
      if (formData.description.trim()) {
        data.append('description', formData.description.trim());
      }

      const response = await videoService.uploadVideo(data);
      const videoId = response.data.video._id;
      navigate(`/videos/${videoId}`);
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Upload failed';
      setError(message);
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        <h1 className="text-3xl font-bold mb-2">Upload Video</h1>
        <p className="text-gray-600 mb-8">
          Upload a video for processing and sensitivity analysis
        </p>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Video Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              className="input-field"
              placeholder="Enter video title"
              disabled={uploading}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="input-field resize-none"
              placeholder="Enter video description (optional)"
              rows="4"
              disabled={uploading}
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Video File <span className="text-red-500">*</span>
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-sky-500 transition">
              <input
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                disabled={uploading}
                className="hidden"
                id="video-input"
                required
              />
              <label htmlFor="video-input" className="cursor-pointer block">
                <div className="text-4xl mb-3">🎥</div>
                <p className="font-medium text-gray-700 mb-1">
                  {formData.video ? formData.video.name : 'Click to select or drag and drop'}
                </p>
                <p className="text-sm text-gray-500">
                  MP4, MOV, WebM • Maximum 500MB
                </p>
              </label>
            </div>
          </div>

          {/* Upload Progress */}
          {uploading && (
            <div>
              <div className="flex justify-between mb-2">
                <p className="text-sm font-medium text-gray-700">Uploading...</p>
                <p className="text-sm font-medium text-gray-700">{uploadProgress}%</p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-sky-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={uploading}
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? 'Uploading...' : 'Upload Video'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/videos')}
              disabled={uploading}
              className="flex-1 btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
          </div>
        </form>

        {/* Info Box */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <strong>ℹ️ What happens next:</strong> After uploading, your video will be automatically analyzed for content sensitivity. You'll see real-time updates on the video detail page.
          </p>
        </div>
      </div>
    </div>
  );
}
