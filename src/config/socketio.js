const dotenv = require('dotenv');
const { Server: SocketIOServer } = require('socket.io');
const jwt = require('jsonwebtoken');

dotenv.config();

const initializeSocketIO = (server) => {
    const io = new SocketIOServer(server, {
        cors: {
            origin: '*',
            methods: ['GET', 'POST'],
            credentials: true
        },
        transports: ['websocket', 'polling'],
        allowEIO3: true,
        pingTimeout: 60000,
        pingInterval: 25000,
    });

    io.use((socket, next) => {
        const token = socket.handshake.auth && socket.handshake.auth.token;

        if (!token) {
            return next(new Error('Authentication error: No token provided'));
        }

        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
            if (err) {
                console.error('JWT verification error:', err.message);
                return next(new Error('Authentication error: Invalid token'));
            }

            socket.user = decoded.user;
            socket.data = socket.data || {};
            socket.data.userId = decoded.user.id;

            socket.join(`user_${decoded.user.id}`);

            next();
        });
    });
       
    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.data.userId}, Socket ID: ${socket.id}`);

        // registerUserEvents(io, socket); // uncomment only if defined

        socket.on('disconnect', (reason) => {
            console.log(`User disconnected: ${socket.data.userId}, Reason: ${reason}`);
        });

        socket.on('error', (error) => {
            console.error(`Socket error for user ${socket.data.userId}:`, error);
        });
    });

    return io;
};

module.exports = { initializeSocketIO };
