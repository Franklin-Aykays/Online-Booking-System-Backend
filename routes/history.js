const express = require('express');
const router = express.Router();
const historyController = require('../controllers/historyController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// User booking history
router.get('/user', auth, role(['customer']), historyController.userHistory);
// Provider booking management
router.get('/provider', auth, role(['provider']), historyController.providerBookings);

module.exports = router;
