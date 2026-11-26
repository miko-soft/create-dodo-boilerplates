module.exports = {
  collection: '',
  _id: true,
  id: false,
  autoIndex: true,
  minimize: true,
  strict: true,
  validateBeforeSave: true,
  timestamps: {
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  },
  new: true,
};
