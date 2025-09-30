const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// Provider creates a service
router.post('/', auth, role(['provider']), serviceController.createService);
// Provider gets their services
router.get('/my', auth, role(['provider']), serviceController.getProviderServices);

module.exports = router;
