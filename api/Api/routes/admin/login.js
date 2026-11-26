const jwt = require('jsonwebtoken');
const adminsModel = require('../../models/usr_admins.model.js');


// POST /admin/login
exports.login = (req, res, next) => {
  const { username, password } = req.body;

  adminsModel.login(username, password)
    .then(adminDoc => {
      const jwt_payload = { id: adminDoc._id, username: adminDoc.username, role: 'admin' };
      const jwtToken = jwt.sign(jwt_payload, process.env.API_TOKEN);

      adminDoc.password = '--removed--';

      const jdata = {
        success: true,
        message: 'Login successful.',
        jwtToken: 'JWT ' + jwtToken,
        loggedUser: adminDoc
      };
      res.json(jdata);

      return adminsModel.editOne(
        { _id: adminDoc._id },
        { $inc: { login_counter: 1 }, login_last: new Date(), login_last_ip: req.ip }
      );
    })
    .catch(next);
};


// GET /admin/loggedinfo
exports.loggedinfo = (req, res, next) => {
  const adminDoc = { ...req.user.toObject() };
  delete adminDoc.password;
  res.json({ success: true, loggedUser: adminDoc });
};
