const mongoose = require('mongoose');

const connectionOpts = {
  minPoolSize: 1,
  maxPoolSize: 100,
  socketTimeoutMS: 8000,
  serverSelectionTimeoutMS: 8000,
  heartbeatFrequencyMS: 5000,
  keepAlive: true
};

mongoose.set('strictQuery', false);

mongoose.connection.on('error', (err) => {
  console.error('\x1b[31m[MongoDB] Connection error:\x1b[0m', err.message);
});

mongoose.connection.on('connected', () => {
  const { host, port, name } = mongoose.connection;
  console.log(`\x1b[32m[MongoDB] Connected to ${host}:${port}/${name}\x1b[0m`);
});

mongoose.connection.on('reconnected', () => {
  const { host, port, name } = mongoose.connection;
  console.log(`\x1b[33m[MongoDB] Reconnected to ${host}:${port}/${name}\x1b[0m`);
});

mongoose.connection.on('disconnected', () => {
  const { host, port, name } = mongoose.connection;
  console.log(`\x1b[33m[MongoDB] Disconnected from ${host}:${port}/${name}\x1b[0m`);
});

process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('[MongoDB] Connection closed due to SIGINT');
  process.exit(0);
});

module.exports = {
  connectDefault(uri) {
    return mongoose.connect(uri, connectionOpts);
  },
  connect(uri) {
    return mongoose.createConnection(uri, connectionOpts);
  }
};
