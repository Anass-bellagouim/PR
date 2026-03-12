const express = require('express');
const {
  createRoom,
  updateRoom,
  deleteRoom,
  getRooms,
  getAvailableRooms,
  getRoomById,
  setAvailability
} = require('../controllers/roomController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', auth, getRooms);
router.get('/available', auth, getAvailableRooms);
router.get('/:id', auth, getRoomById);

router.post('/', auth, role('admin'), createRoom);
router.put('/:id', auth, role('admin'), updateRoom);
router.delete('/:id', auth, role('admin'), deleteRoom);

router.patch('/:id/availability', auth, role('admin', 'employee'), setAvailability);

module.exports = router;
