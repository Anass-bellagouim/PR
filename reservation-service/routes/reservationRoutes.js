const express = require('express');
const {
  createReservation,
  cancelReservation,
  checkIn,
  checkOut,
  getReservations
} = require('../controllers/reservationController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', auth, getReservations);
router.post('/', auth, role('admin', 'employee'), createReservation);
router.patch('/:id/cancel', auth, role('admin', 'employee'), cancelReservation);
router.patch('/:id/check-in', auth, role('admin', 'employee'), checkIn);
router.patch('/:id/check-out', auth, role('admin', 'employee'), checkOut);

module.exports = router;
