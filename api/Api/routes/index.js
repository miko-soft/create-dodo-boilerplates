const express = require('express');
const router = express.Router();


// --- Auth protection handlers ---
const passport = require('passport');
const authCheckUsers = passport.authenticate('jwt', { session: false });
const mustHaveRoles = (roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, message: 'Forbidden.' });
  }
  next();
};



// --- ADMIN ROUTES ---
/*** login ***/
const adminLoginR = require('./admin/login.js');
router.post('/admin/login', adminLoginR.login);
router.get('/admin/loggedinfo', authCheckUsers, mustHaveRoles(['admin']), adminLoginR.loggedinfo);

/*** items ***/
const adminItemsR = require('./admin/items.js');
router.get('/admin/items',     authCheckUsers, mustHaveRoles(['admin']), adminItemsR.list);
router.post('/admin/items',    authCheckUsers, mustHaveRoles(['admin']), adminItemsR.create);
router.put('/admin/items/:id', authCheckUsers, mustHaveRoles(['admin']), adminItemsR.update);
router.delete('/admin/items/:id', authCheckUsers, mustHaveRoles(['admin']), adminItemsR.removeone_by_id);



// --- CUSTOMER ROUTES ---
/*** login ***/
const customerLoginR = require('./customer/login.js');
router.post('/customer/login', customerLoginR.login);
router.get('/customer/loggedinfo', authCheckUsers, mustHaveRoles(['customer']), customerLoginR.loggedinfo);

/*** items (read-only) ***/
const customerItemsR = require('./customer/items.js');
router.get('/customer/items', authCheckUsers, mustHaveRoles(['customer']), customerItemsR.list);


module.exports = router;
