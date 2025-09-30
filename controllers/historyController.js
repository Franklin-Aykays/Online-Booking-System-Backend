const Booking = require('../models/Booking');
const Service = require('../models/Service');
const User = require('../models/User');

exports.userHistory = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.userId })
      .populate('service slot');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.providerBookings = async (req, res) => {
  try {
    // Find all services by this provider
    const services = await Service.find({ provider: req.user.userId });
    const serviceIds = services.map(s => s._id);
    // Find all bookings for these services
    const bookings = await Booking.find({ service: { $in: serviceIds } })
      .populate('user slot');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
