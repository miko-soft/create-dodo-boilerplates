const mongoose = require('mongoose');
const CommonMethods = require('./mutual/CommonMethods.js');
const options = require('./mutual/options');
const authLib = require('../lib/authLib.js');


class UsrCustomers extends CommonMethods {

  constructor() {
    super();
    this.initSchemaModel();
  }

  initSchemaModel() {
    const collection = 'usr_customers';
    const opts = { ...options, collection };

    const schema = new mongoose.Schema({
      first_name: { type: String, required: 'First name is required' },
      last_name: { type: String, required: 'Last name is required' },
      email: { type: String, required: 'Email is required', index: { name: 'email', unique: true }, trim: true, lowercase: true },
      username: { type: String, required: 'Username is required', index: { name: 'username', unique: true }, trim: true },
      password: { type: String, required: 'Password is required' },
      role: { type: String, default: 'customer' },
      login_counter: { type: Number, default: 0 },
      login_last: { type: Date },
      login_last_ip: { type: String },
      is_active: { type: Boolean, default: true },
    }, opts);

    this.model = mongoose.model(`${collection}MD`, schema);
  }

  login(username, password) {
    return this.model
      .findOne({ $or: [{ username }, { email: username }] })
      .then(customerDoc => {
        let err;
        if (!customerDoc) {
          err = new Error('Username does not exist.');
          err.status = 400; err.level = 'info';
          throw err;
        }
        const passEncrypted = authLib.pwdEncrypt(password);
        if (passEncrypted !== customerDoc.password) {
          err = new Error('Password is not correct.');
          err.status = 400; err.level = 'info';
          throw err;
        }
        if (!customerDoc.is_active) {
          err = new Error('Customer account is not active. Contact administrator.');
          err.status = 403; err.level = 'info';
          throw err;
        }
        return customerDoc;
      });
  }

}


module.exports = new UsrCustomers();
