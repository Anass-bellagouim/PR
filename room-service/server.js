const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const roomRoutes = require('./routes/roomRoutes');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ service: 'room-service', status: 'ok' });
});

app.use('/api/rooms', roomRoutes);

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => {
  console.log(`Room service running on port ${PORT}`);
});
