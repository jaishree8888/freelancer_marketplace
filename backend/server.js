require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');

const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const bidRoutes = require('./routes/bids');
const reviewRoutes = require('./routes/reviews');

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGODB_URI,{dbName: 'freelancer_marketplace'})
   .then(() => console.log('MongoDB connected'))
   .catch(err => console.log('MongoDB connection error:', err));

app.get('/api/ping', (req, res) => {
  console.log("Ping endpoint hit");
  res.send("pong");
});

app.use((req, res, next) => {
  console.log("Request received:", req.method, req.url);
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/bids', bidRoutes);
app.use('/api/reviews', reviewRoutes);

// Socket.io for chat
const server = http.createServer(app);
const io = require('socket.io')(server, {
  cors: { origin: "*" }
});

let activeChats = {};

io.on('connection', (socket) => {
  socket.on('joinRoom', ({ roomId }) => {
    socket.join(roomId);
    activeChats[roomId] = activeChats[roomId] || [];
    socket.emit('chatHistory', activeChats[roomId]);
  });

  socket.on('sendMessage', ({ roomId, sender, message }) => {
    const chatMsg = { sender, message, time: Date.now() };
    activeChats[roomId].push(chatMsg);
    io.to(roomId).emit('newMessage', chatMsg);
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
