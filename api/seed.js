require('dotenv').config({ path: __dirname + '/.env' });
const crypto = require('crypto');
const mongoose = require('mongoose');

const PWD_SALT = process.env.PWD_SALT;

function pwdEncrypt(password) {
  return crypto.pbkdf2Sync(password, PWD_SALT, 1000, 32, 'sha512').toString('hex');
}

const schemaOpts = { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } };

const userFields = {
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  username: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  login_counter: { type: Number, default: 0 },
  is_active: { type: Boolean, default: true },
};

const AdminModel    = mongoose.model('usr_adminsSEED',    new mongoose.Schema(userFields, { ...schemaOpts, collection: 'usr_admins' }));
const CustomerModel = mongoose.model('usr_customersSEED', new mongoose.Schema(userFields, { ...schemaOpts, collection: 'usr_customers' }));

const password = pwdEncrypt('12345');

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB\n');

  const seeds = [
    {
      Model: AdminModel,
      label: 'Admin',
      data: {
        first_name: 'Test',
        last_name: 'Admin',
        username: 'testadmin',
        email: 'admin@myapp.com',
        password,
        is_active: true,
      },
    },
    {
      Model: CustomerModel,
      label: 'Customer',
      data: {
        first_name: 'Test',
        last_name: 'Customer',
        username: 'testcustomer',
        email: 'customer@myapp.com',
        password,
        is_active: true,
      },
    },
  ];

  for (const { Model, label, data } of seeds) {
    await Model.updateOne(
      { username: data.username },
      { $set: data },
      { upsert: true }
    );
    console.log(`[${label}]  username: ${data.username}  |  email: ${data.email}  |  password: 12345`);
  }

  await mongoose.disconnect();
  console.log('\nDone.');
}

seed().catch(err => { console.error(err); process.exit(1); });
