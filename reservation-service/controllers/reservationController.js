const axios = require('axios');
const Reservation = require('../models/Reservation');

const buildHeaders = (req) => ({
  headers: {
    Authorization: req.headers.authorization || ''
  }
});

const checkClientExists = async (clientId, req) => {
  const url = `${process.env.CLIENT_SERVICE_URL}/api/clients/${clientId}`;
  const response = await axios.get(url, buildHeaders(req));
  return response.data;
};

const checkRoomAvailability = async (roomId, req) => {
  const url = `${process.env.ROOM_SERVICE_URL}/api/rooms/${roomId}`;
  const response = await axios.get(url, buildHeaders(req));
  return response.data;
};

const setRoomAvailability = async (roomId, isAvailable, req) => {
  const url = `${process.env.ROOM_SERVICE_URL}/api/rooms/${roomId}/availability`;
  await axios.patch(url, { isAvailable }, buildHeaders(req));
};

exports.createReservation = async (req, res) => {
  try {
    const { clientId, roomId, startDate, endDate } = req.body;

    if (!clientId || !roomId || !startDate || !endDate) {
      return res.status(400).json({ message: 'clientId, roomId, startDate and endDate are required' });
    }

    const client = await checkClientExists(clientId, req).catch(() => null);
    if (!client) {
      return res.status(400).json({ message: 'Client does not exist' });
    }

    const room = await checkRoomAvailability(roomId, req).catch(() => null);
    if (!room) {
      return res.status(400).json({ message: 'Room does not exist' });
    }

    if (!room.isAvailable) {
      return res.status(400).json({ message: 'Room is not available' });
    }

    const reservation = await Reservation.create({
      clientId,
      roomId,
      startDate,
      endDate,
      status: 'reserved'
    });

    await setRoomAvailability(roomId, false, req);

    res.status(201).json(reservation);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.cancelReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    if (reservation.status === 'cancelled' || reservation.status === 'checked-out') {
      return res.status(400).json({ message: 'Reservation already finished' });
    }

    reservation.status = 'cancelled';
    await reservation.save();

    await setRoomAvailability(reservation.roomId, true, req);

    res.json(reservation);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.checkIn = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    if (reservation.status !== 'reserved') {
      return res.status(400).json({ message: 'Only reserved booking can check-in' });
    }

    reservation.status = 'checked-in';
    await reservation.save();

    res.json(reservation);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.checkOut = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    if (reservation.status !== 'checked-in') {
      return res.status(400).json({ message: 'Only checked-in booking can check-out' });
    }

    reservation.status = 'checked-out';
    await reservation.save();

    await setRoomAvailability(reservation.roomId, true, req);

    res.json(reservation);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
