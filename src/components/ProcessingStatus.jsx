import { useState, useEffect } from 'react';
import { getSocket, subscribeToProcessing } from '../services/socket';

export default function ProcessingStatus({ video }) {
  const [processing, setProcessing] = useState({
    progress: video?.processingProgress || 0,
    status: video?.processingStatus || 'pending',
    message: '',
    sensitivityScore: video?.sensitivityScore || null,
  });

  useEffect(() => {
    try {
      const socket = getSocket();
      const unsubscribe = subscribeToProcessing(video._id, (data) => {
        setProcessing((prev) => ({
          ...prev,
          ...data,
        }));
      });

      return unsubscribe;
    } catch (error) {
      console.error('Socket initialization error:', error);
    }
  }, [video._id]);

  const isSafe = processing.sensitivityScore !== null && processing.sensitivityScore < 0.5;

  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-6">Processing Status</h2>

      <div className="space-y-6">
        {/* Status Badge */}
        <div className="flex items-center gap-4">
          <div className="text-4xl">
            {processing.status === 'pending' && '⏳'}
            {processing.status === 'processing' && '⚙️'}
            {processing.status === 'completed' && '✅'}
            {processing.status === 'failed' && '❌'}
          </div>
          <div>
            <p className="text-sm text-gray-600">Current Status</p>
            <p className="text-xl font-semibold capitalize">{processing.status}</p>
            {processing.message && (
              <p className="text-sm text-gray-500 mt-1">{processing.message}</p>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        {processing.status === 'processing' && (
          <div>
            <div className="flex justify-between mb-2">
              <p className="text-sm font-medium text-gray-700">Processing Progress</p>
              <p className="text-sm font-medium text-gray-700">{processing.progress}%</p>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-sky-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${processing.progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Sensitivity Result */}
        {processing.sensitivityScore !== null && (
          <div className="border-t pt-6">
            <p className="text-sm text-gray-600 mb-3">Content Safety Analysis</p>
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-4 rounded-lg ${isSafe ? 'bg-green-100' : 'bg-red-100'}`}>
                <p className={`text-sm font-medium ${isSafe ? 'text-green-800' : 'text-red-800'}`}>
                  Classification
                </p>
                <p className={`text-lg font-bold ${isSafe ? 'text-green-900' : 'text-red-900'}`}>
                  {isSafe ? '🟢 Safe' : '🚩 Flagged'}
                </p>
              </div>
              <div className="p-4 bg-blue-100 rounded-lg">
                <p className="text-sm font-medium text-blue-800">
                  Safety Score
                </p>
                <p className="text-lg font-bold text-blue-900">
                  {(processing.sensitivityScore * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
