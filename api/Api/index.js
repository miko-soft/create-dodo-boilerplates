const http = require('http');
const app = require('./app.js');

class Api {
  start(port) {
    const server = http.createServer(app);
    server.listen(port);
    server.on('error', this.onError.bind(this));
    server.on('listening', () => this.onListening(port));
  }

  onError(error) {
    if (error.syscall !== 'listen') throw error;
    if (error.code === 'EACCES') {
      console.error(`Port requires elevated privileges`);
      process.exit(1);
    } else if (error.code === 'EADDRINUSE') {
      console.error(`Port is already in use`);
      process.exit(1);
    } else {
      throw error;
    }
  }

  onListening(port) {
    console.log(`\x1b[32m myapp-api listening on port ${port}\x1b[0m`);
  }
}

module.exports = Api;
