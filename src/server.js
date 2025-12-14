const app = require('./app');
const { createUserTable } = require('./models/userModels');
const pool = require('./config/db');
const http = require('http');
const { initializeSocketIO } = require('./config/socketio');
const PORT = process.env.PORT || 8080;

const startServer = async () => {
  try {
    await pool.connect();
    console.log('✅ Database connected successfully');

    await createUserTable();
    console.log('✅ All tables created or verified successfully');

    // Create HTTP server
    const server = http.createServer(app);

    // Initialize Socket.IO
    const io = initializeSocketIO(server);
    console.log('✅ Socket.IO initialized successfully');

    // Make io accessible in routes if needed
    app.set('io', io);

    // CRITICAL FIX: Use server.listen() instead of app.listen()
    server.listen(PORT, '0.0.0.0', () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`✅ Socket.IO ready at http://0.0.0.0:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Server startup failed:', err);
    process.exit(1);
  }
};

startServer();