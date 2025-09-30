const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// Book a slot (customer)
router.post('/', auth, role(['customer']), bookingController.bookSlot);
// Cancel a booking (customer)
router.post('/cancel/:bookingId', auth, role(['customer']), bookingController.cancelBooking);
// Reschedule a booking (customer)
router.post('/reschedule/:bookingId', auth, role(['customer']), bookingController.rescheduleBooking);

module.exports = router;
