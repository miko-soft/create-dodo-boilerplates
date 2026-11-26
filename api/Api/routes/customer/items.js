const itemsModel = require('../../models/items.model.js');


// GET /customer/items (read-only)
exports.list = (req, res, next) => {
  const moQuery = { is_active: true };
  const limit = +req.query.limit || 10;
  const skip = +req.query.skip || 0;
  const sort = req.query.sort || { created_at: -1 };

  itemsModel.list(moQuery, limit, skip, sort)
    .then(result => res.json(result))
    .catch(next);
};
