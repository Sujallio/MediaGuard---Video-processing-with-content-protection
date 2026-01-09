import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { VideoProvider } from './context/VideoContext';
import Navbar from './components/Navbar';
import DashboardPage from './pages/Dashboard';
import Upload from './pages/Upload';
import VideoLibrary from './pages/VideoLibrary';
import VideoDetail from './pages/VideoDetail';
import './index.css';

function App() {
  return (
    <Router>
      <VideoProvider>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/upload" element={<Upload />} />
              <Route path="/videos" element={<VideoLibrary />} />
              <Route path="/videos/:videoId" element={<VideoDetail />} />
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </main>
        </div>
      </VideoProvider>
    </Router>
  );
}

export default App;
