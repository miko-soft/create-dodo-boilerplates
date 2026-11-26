const itemsModel = require('../../models/items.model.js');


// GET /admin/items
exports.list = (req, res, next) => {
  const moQuery = {};
  const limit = +req.query.limit || 10;
  const skip = +req.query.skip || 0;
  const sort = req.query.sort || { created_at: -1 };

  itemsModel.list(moQuery, limit, skip, sort)
    .then(result => res.json(result))
    .catch(next);
};


// POST /admin/items
exports.create = (req, res, next) => {
  const body = req.body;

  itemsModel.add(body)
    .then(doc => res.json({ success: true, message: 'Item created.', data: doc }))
    .catch(next);
};


// PUT /admin/items/:id
exports.update = (req, res, next) => {
  const id = req.params.id;
  const body = req.body;

  itemsModel.editOne({ _id: id }, body)
    .then(doc => res.json({ success: true, message: 'Item updated.', data: doc }))
    .catch(next);
};


// DELETE /admin/items/:id
exports.removeone_by_id = (req, res, next) => {
  const id = req.params.id;

  itemsModel.deleteOne({ _id: id })
    .then(() => res.json({ success: true, message: 'Item deleted.' }))
    .catch(next);
};
