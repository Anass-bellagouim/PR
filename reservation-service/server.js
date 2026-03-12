const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const reservationRoutes = require('./routes/reservationRoutes');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ service: 'reservation-service', status: 'ok' });
});

app.use('/api/reservations', reservationRoutes);

const PORT = process.env.PORT || 4004;
app.listen(PORT, () => {
  console.log(`Reservation service running on port ${PORT}`);
});
