const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
  date: { type: String, required: true }, // ISO date string
  time: { type: String, required: true }, // e.g. '14:00'
  availability: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Slot', slotSchema);
