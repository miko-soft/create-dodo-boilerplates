require('dotenv').config({ path: __dirname + '/.env' });

// Rename 'myapp_api' to your project name throughout the codebase
global.myapp_api = {
  DEBUG: process.env.NODE_ENV !== 'production',
  env: {
    port: process.env.PORT || 9992,
    mongodb: process.env.MONGODB_URI || 'mongodb://localhost:27017/myapp',
    api_token: process.env.API_TOKEN,
    pwd_salt: process.env.PWD_SALT,
    auth_encryption_key: process.env.AUTH_ENCRYPTION_KEY
  },
  req: null,
  res: null
};

const Api = require('./Api/index.js');
const api = new Api();
api.start(global.myapp_api.env.port);
