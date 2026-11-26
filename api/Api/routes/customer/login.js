const jwt = require('jsonwebtoken');
const customersModel = require('../../models/usr_customers.model.js');


// POST /customer/login
exports.login = (req, res, next) => {
  const { username, password } = req.body;

  customersModel.login(username, password)
    .then(customerDoc => {
      const jwt_payload = { id: customerDoc._id, username: customerDoc.username, role: 'customer' };
      const jwtToken = jwt.sign(jwt_payload, process.env.API_TOKEN);

      customerDoc.password = '--removed--';

      const jdata = {
        success: true,
        message: 'Login successful.',
        jwtToken: 'JWT ' + jwtToken,
        loggedUser: customerDoc
      };
      res.json(jdata);

      return customersModel.editOne(
        { _id: customerDoc._id },
        { $inc: { login_counter: 1 }, login_last: new Date(), login_last_ip: req.ip }
      );
    })
    .catch(next);
};


// GET /customer/loggedinfo
exports.loggedinfo = (req, res, next) => {
  const customerDoc = { ...req.user.toObject() };
  delete customerDoc.password;
  res.json({ success: true, loggedUser: customerDoc });
};
