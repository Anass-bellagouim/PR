const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema(
  {
    clientId: { type: String, required: true },
    roomId: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ['reserved', 'cancelled', 'checked-in', 'checked-out'],
      default: 'reserved'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Reservation', reservationSchema);
