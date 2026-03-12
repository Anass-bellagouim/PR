const express = require('express');
const {
  createClient,
  updateClient,
  deleteClient,
  getClients,
  getClientById
} = require('../controllers/clientController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/', auth, getClients);
router.get('/:id', auth, getClientById);
router.post('/', auth, role('admin', 'employee'), createClient);
router.put('/:id', auth, role('admin', 'employee'), updateClient);
router.delete('/:id', auth, role('admin', 'employee'), deleteClient);

module.exports = router;
