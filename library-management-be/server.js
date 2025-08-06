// const express = require('express');
// const cors = require('cors');
// const app = express();
// const port = 3000;
// app.use(cors());
// app.use(express.json());
// const bookRoutes = require('./routes/books');
// const userRoutes = require('./routes/users');
// app.use('/books', bookRoutes);
// app.use('/users', userRoutes);
// app.listen(port, () => console.log('Server running on  http://localhost:' + port));

// server.js
const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*', // allow all for now
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

// Make io accessible everywhere
app.set('io', io);

io.on('connection', (socket) => {
  console.log('🟢 New client connected:', socket.id);
});

const PORT = 3000;
server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
