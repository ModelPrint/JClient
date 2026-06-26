// Backend server.js - Express.js with Socket.io
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'JClient Backend Service is running!' });
});

// Friend System API
app.get('/api/friends/status', (req, res) => {
  // Mock data - in production would come from database
  const friendsStatus = [
    { id: 1, username: 'Player1', status: 'online', lastSeen: '2 minutes ago' },
    { id: 2, username: 'Player2', status: 'offline', lastSeen: '1 hour ago' },
    { id: 3, username: 'Player3', status: 'playing', lastSeen: 'Just now', currentServer: 'Hypixel' }
  ];
  res.json(friendsStatus);
});

app.post('/api/friends/add', (req, res) => {
  const { username } = req.body;
  res.json({ message: `Friend request sent to ${username}`, success: true });
});

app.delete('/api/friends/remove/:id', (req, res) => {
  const friendId = req.params.id;
  res.json({ message: `Friend ${friendId} removed`, success: true });
});

// Marketplace Updates API
app.get('/api/updates/mods', (req, res) => {
  const updates = [
    { id: 1, name: 'OptiFine', version: '1.20.1-HD-U-G9', released: '2024-05-15' },
    { id: 2, name: 'Sodium', version: '0.4.8', released: '2024-05-12' },
    { id: 3, name: 'Iris Shaders', version: '1.5.4', released: '2024-05-10' }
  ];
  res.json(updates);
});

app.get('/api/updates/resource-packs', (req, res) => {
  const updates = [
    { id: 1, name: 'Faithful 32x', version: '1.20.1', released: '2024-05-14' },
    { id: 2, name: 'John Smith Legacy', version: '1.20.1', released: '2024-05-08' }
  ];
  res.json(updates);
});

// Cosmetics API
const dailyCosmetics = {
  date: new Date().toISOString().split('T')[0],
  freeItemId: 'cape-draconic',
};

const cosmeticsCatalog = [
  { id: 'cape-draconic', name: 'DraconicCape', description: 'Animated dragon wings Cape', category: 'cape', rarity: 'epic', isFree: true },
  { id: 'cape-galaxy', name: 'Galaxy Cape', description: 'A cosmic nebula flowing behind you', category: 'cape', rarity: 'legendary', isFree: false },
  { id: 'particle-ninja', name: 'Ninja Star Effect', description: 'Particle trail on movement', category: 'particle', rarity: 'rare', isFree: true },
  { id: 'particle-flame', name: 'Flame Aura', description: 'Blazing fire particles around you', category: 'particle', rarity: 'epic', isFree: false },
  { id: 'hat-tophat', name: 'Top Hat', description: 'A stylish top hat', category: 'hat', rarity: 'common', isFree: true },
  { id: 'hat-crown', name: 'Golden Crown', description: 'Rule the server in style', category: 'hat', rarity: 'legendary', isFree: false },
  { id: 'emote-dab', name: 'Dab', description: 'Strike a pose', category: 'emote', rarity: 'common', isFree: true },
  { id: 'emote-floss', name: 'Floss Dance', description: 'Show off your moves', category: 'emote', rarity: 'rare', isFree: true },
  { id: 'cape-flame', name: 'Flame Cape', description: 'A cape of pure fire', category: 'cape', rarity: 'epic', isFree: false },
  { id: 'particle-hearts', name: 'Heart Trail', description: 'Leave hearts wherever you go', category: 'particle', rarity: 'rare', isFree: true },
];

app.get('/api/cosmetics', (req, res) => {
  res.json(cosmeticsCatalog);
});

app.get('/api/cosmetics/daily-free', (req, res) => {
  res.json(dailyCosmetics);
});

const equippedItems = new Set();
app.post('/api/cosmetics/equip/:id', (req, res) => {
  const { id } = req.params;
  const item = cosmeticsCatalog.find(c => c.id === id);
  if (!item) return res.status(404).json({ error: 'Cosmetic not found' });
  equippedItems.add(id);
  res.json({ message: `${item.name} equipped`, id, equipped: true });
});

app.post('/api/cosmetics/unequip/:id', (req, res) => {
  const { id } = req.params;
  equippedItems.delete(id);
  res.json({ message: `Unequipped ${id}`, id, equipped: false });
});

// WebSocket for real-time friend updates
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  // Send initial friend status
  socket.emit('friends-update', [
    { id: 1, username: 'Player1', status: 'online' },
    { id: 2, username: 'Player2', status: 'offline' }
  ]);
  
  // Handle friend requests
  socket.on('send-friend-request', (data) => {
    console.log('Friend request sent:', data);
    io.to(data.targetId).emit('friend-request-received', { from: socket.id, ...data });
  });
  
  // Handle disconnect
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`JClient Backend Server running on port ${PORT}`);
});

module.exports = { app, server, io };