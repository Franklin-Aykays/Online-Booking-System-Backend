const Booking = require('../models/Booking');
const Slot = require('../models/Slot');

exports.bookSlot = async (req, res) => {
  try {
    const { slot, service } = req.body;
    const user = req.user.userId;
    // Check slot availability
    const slotDoc = await Slot.findById(slot);
    if (!slotDoc || !slotDoc.availability) {
      return res.status(400).json({ message: 'Slot not available' });
    }
    // Mark slot unavailable
    slotDoc.availability = false;
    await slotDoc.save();
  // Create booking
  const booking = new Booking({ user, slot, service, status: 'booked' });
  await booking.save();

  // Send booking confirmation email
  const User = require('../models/User');
  const Service = require('../models/Service');
  const { sendBookingConfirmation } = require('../utils/mailer');
  const userDoc = await User.findById(user);
  const serviceDoc = await Service.findById(service);
  if (userDoc && userDoc.email) {
    const subject = 'Booking Confirmation';
    const text = `Dear ${userDoc.name},\nYour booking for ${serviceDoc ? serviceDoc.name : 'the service'} on ${slotDoc.date} at ${slotDoc.time} is confirmed.`;
    try { await sendBookingConfirmation(userDoc.email, subject, text); } catch (e) { /* ignore mail errors */ }
  }

  res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.user.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    booking.status = 'cancelled';
    await booking.save();
    // Mark slot available again
    await Slot.findByIdAndUpdate(booking.slot, { availability: true });
    res.json({ message: 'Booking cancelled' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.rescheduleBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { newSlot } = req.body;
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.user.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }
    // Mark old slot available
    await Slot.findByIdAndUpdate(booking.slot, { availability: true });
    // Check new slot availability
    const slotDoc = await Slot.findById(newSlot);
    if (!slotDoc || !slotDoc.availability) {
      return res.status(400).json({ message: 'New slot not available' });
    }
    slotDoc.availability = false;
    await slotDoc.save();
    booking.slot = newSlot;
    booking.status = 'rescheduled';
    await booking.save();
    res.json({ message: 'Booking rescheduled', booking });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
