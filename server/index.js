const { Server } = require('@hocuspocus/server');

const server = new Server({
  port: 5005,
});

server.listen();
console.log('Hocuspocus WebSocket server listening on port 5005');
