require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());



// Routes

const authRoutes = require('./routes/auth');
const serviceRoutes = require('./routes/service');
const slotRoutes = require('./routes/slot');

const bookingRoutes = require('./routes/booking');
const historyRoutes = require('./routes/history');

app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/slots', slotRoutes);

app.use('/api/bookings', bookingRoutes);
app.use('/api/history', historyRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error('MongoDB connection error:', err));
