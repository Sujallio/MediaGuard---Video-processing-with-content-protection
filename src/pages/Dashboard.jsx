import { useEffect } from 'react';
import { useVideo } from '../hooks/useVideo';
import Dashboard from '../components/Dashboard';

export default function DashboardPage() {
  const { videos, fetchVideos } = useVideo();

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  return <Dashboard user={{ name: 'User' }} videos={videos} />;
}
