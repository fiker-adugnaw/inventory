const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

let io;

const initSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: process.env.FRONTEND_URL || 'http://localhost:3000',
            methods: ['GET', 'POST'],
            credentials: true
        }
    });

    // Authentication Middleware for Socket
    io.use(async (socket, next) => {
        try {
            const token = socket.handshake.auth.token;
            if (!token) return next(new Error('Authentication error: Token missing'));

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await User.findById(decoded.id).select('-password');
            
            if (!user) return next(new Error('Authentication error: User not found'));
            
            socket.user = user;
            next();
        } catch (err) {
            next(new Error('Authentication error: Invalid token'));
        }
    });

    io.on('connection', (socket) => {
        console.log(`📡 User Connected: ${socket.user.fullName} (${socket.id})`);

        // Join a private room for direct notifications
        socket.join(`user_${socket.user._id}`);

        // Handle typing indicators
        socket.on('typing', (data) => {
            // data = { receiverId }
            socket.to(`user_${data.receiverId}`).emit('typing_status', {
                senderId: socket.user._id,
                isTyping: true
            });
        });

        socket.on('stop_typing', (data) => {
            socket.to(`user_${data.receiverId}`).emit('typing_status', {
                senderId: socket.user._id,
                isTyping: false
            });
        });

        socket.on('disconnect', () => {
            console.log(`🔌 User Disconnected: ${socket.user.fullName}`);
        });
    });

    return io;
};

const getIO = () => {
    if (!io) throw new Error('Socket.io not initialized!');
    return io;
};

module.exports = { initSocket, getIO };
