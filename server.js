// server.js

// 1. Bring in Express (the shopkeeper)
const express = require('express');

// 2. Create our app (the shop itself)
const app = express();

// 3. Build the main hall using Node's http module
const http = require('http').createServer(app);

// 4. Add Socket.io (the walkie-talkie system)
const io = require('socket.io')(http);

// 5. When someone visits '/', show them index.html
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// 6. When a customer connects
io.on('connection', (socket) => {
  console.log('a user connected');

  // 7. When they send a message, broadcast it to everyone
  socket.on('chat message', (msg) => {
    io.emit('chat message', msg);
  });
});

// 8. Open the shop on port 3000
http.listen(3000, '0.0.0.0', () => {
  console.log('listening on 0.0.0.0:3000');
});

