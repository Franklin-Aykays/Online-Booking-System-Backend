const express = require('express');
const router = express.Router();
const slotController = require('../controllers/slotController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// Provider creates a slot for a service
router.post('/', auth, role(['provider']), slotController.createSlot);
// Get all slots for a service
router.get('/:serviceId', slotController.getServiceSlots);

module.exports = router;
