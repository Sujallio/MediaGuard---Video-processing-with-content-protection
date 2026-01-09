import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-2xl font-bold text-sky-600 hover:text-sky-700"
          >
            📹 VideoStream
          </button>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => navigate('/dashboard')}
              className="text-gray-700 hover:text-sky-600 transition font-medium"
            >
              Dashboard
            </button>
            <button
              onClick={() => navigate('/videos')}
              className="text-gray-700 hover:text-sky-600 transition font-medium"
            >
              Library
            </button>
            <button
              onClick={() => navigate('/upload')}
              className="text-gray-700 hover:text-sky-600 transition font-medium"
            >
              Upload
            </button>
          </div>

          {/* Empty space for layout */}
          <div />
        </div>
      </div>
    </nav>
  );
}
