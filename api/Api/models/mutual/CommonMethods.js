class CommonMethods {

  add(doc) {
    return this.model.create(doc);
  }

  save(docObj) {
    const doc = new this.model(docObj);
    return doc.save();
  }

  list(moQuery, limit, skip, sort, select) {
    return this.model
      .countDocuments(moQuery)
      .then(resultsNum => {
        return this.model
          .find(moQuery)
          .limit(limit)
          .skip(skip)
          .sort(sort)
          .select(select)
          .exec()
          .then(resultsArr => ({
            success: true,
            count: resultsNum,
            data: resultsArr
          }));
      });
  }

  listFast(moQuery, limit, skip, sort, select) {
    return this.model
      .find(moQuery)
      .limit(limit)
      .skip(skip)
      .sort(sort)
      .select(select);
  }

  getOne(moQuery, sort, select) {
    return this.model
      .findOne(moQuery)
      .sort(sort)
      .select(select)
      .exec();
  }

  editOne(moQuery, docNew, updOpts) {
    if (!updOpts) {
      updOpts = {
        new: true,
        upsert: false,
        fields: false,
        sort: false,
        runValidators: true,
      };
    }
    return this.model.findOneAndUpdate(moQuery, docNew, updOpts).exec();
  }

  upsertOne(moQuery, docNew) {
    const updOpts = { new: true, upsert: true, fields: false, sort: false, runValidators: true };
    return this.model.findOneAndUpdate(moQuery, docNew, updOpts).exec();
  }

  editMultiple(moQuery, docNew, updOpts) {
    if (!updOpts) {
      updOpts = { strict: true, upsert: false, writeConcern: null, omitUndefined: false };
    }
    return this.model.updateMany(moQuery, docNew, updOpts);
  }

  upsertMultiple(moQuery, docNew) {
    const updOpts = { strict: true, upsert: true, writeConcern: null, omitUndefined: false };
    return this.model.updateMany(moQuery, docNew, updOpts);
  }

  deleteOne(moQuery) {
    return this.model.findOne(moQuery)
      .then(doc => {
        if (!doc) { throw new Error('No matching document was found for the query, so no deletion will take place.'); }
        return doc.deleteOne();
      });
  }

  deleteMultiple(moQuery) {
    return this.model.deleteMany(moQuery);
  }

  countDocs(moQuery) {
    return this.model.countDocuments(moQuery)
      .then(count => +count || 0);
  }

}


module.exports = CommonMethods;
