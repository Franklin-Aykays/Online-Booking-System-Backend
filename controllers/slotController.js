const Slot = require('../models/Slot');


exports.createSlot = async (req, res) => {
  try {
    const { service, date, time } = req.body;
    // Check for overlapping slot
    const existing = await Slot.findOne({ service, date, time });
    if (existing) {
      return res.status(400).json({ message: 'Slot already exists for this service, date, and time.' });
    }
    const slot = new Slot({ service, date, time });
    await slot.save();
    res.status(201).json(slot);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getServiceSlots = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const slots = await Slot.find({ service: serviceId });
    res.json(slots);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
