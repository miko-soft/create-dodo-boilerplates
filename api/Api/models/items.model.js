const mongoose = require('mongoose');
const CommonMethods = require('./mutual/CommonMethods.js');
const options = require('./mutual/options');


class Items extends CommonMethods {

  constructor() {
    super();
    this.initSchemaModel();
  }

  initSchemaModel() {
    const collection = 'items';
    const opts = { ...options, collection };

    const schema = new mongoose.Schema({
      name: { type: String, required: 'Name is required', trim: true },
      description: { type: String, default: '' },
      is_active: { type: Boolean, default: true },
    }, opts);

    this.model = mongoose.model(`${collection}MD`, schema);
  }

}


module.exports = new Items();
