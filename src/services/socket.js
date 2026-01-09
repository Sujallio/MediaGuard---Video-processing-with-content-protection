import { io } from 'socket.io-client';

let socket = null;

export const initializeSocket = (token) => {
  if (socket) return socket;

  socket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000', {
    auth: { token },
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
  });

  socket.on('connect', () => {
    console.log('Socket connected:', socket.id);
  });

  socket.on('disconnect', () => {
    console.log('Socket disconnected');
  });

  socket.on('error', (error) => {
    console.error('Socket error:', error);
  });

  return socket;
};

export const getSocket = () => {
  if (!socket) {
    throw new Error('Socket not initialized. Call initializeSocket first.');
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const subscribeToProcessing = (videoId, callback) => {
  const sock = getSocket();
  const eventName = `processing:${videoId}`;
  sock.on(eventName, callback);
  return () => sock.off(eventName, callback);
};

export const subscribeToUploadProgress = (callback) => {
  const sock = getSocket();
  sock.on('upload:progress', callback);
  return () => sock.off('upload:progress', callback);
};
