const { Strategy: JwtStrategy, ExtractJwt } = require('passport-jwt');
const usr_admins_model    = require('../../models/usr_admins.model.js');
const usr_customers_model = require('../../models/usr_customers.model.js');

const modelByRole = {
  admin:    usr_admins_model,
  customer: usr_customers_model,
};

module.exports = (passport) => {
  const opts = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderWithScheme('JWT'),
    secretOrKey: process.env.API_TOKEN
  };

  passport.use(new JwtStrategy(opts, async (jwt_payload, done) => {
    try {
      const mdl = modelByRole[jwt_payload.role] || usr_admins_model;
      const userDoc = await mdl.model.findById(jwt_payload.id);
      if (!userDoc) return done(null, false);
      if (!userDoc.is_active) return done(null, false);
      return done(null, userDoc);
    } catch (err) {
      return done(err, false);
    }
  }));
};
