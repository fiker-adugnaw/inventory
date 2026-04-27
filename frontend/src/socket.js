import { io } from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

const socket = io(SOCKET_URL, {
    autoConnect: false,
    auth: (cb) => {
        cb({ token: localStorage.getItem('token') });
    },
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 2000,
});

// Diagnostic listeners
socket.on('connect', () => console.log('📡 Connected to LegalLink Socket Server'));
socket.on('connect_error', (err) => console.error('❌ Socket Connection Error:', err.message));

export default socket;
