const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const clientRoutes = require('./routes/clientRoutes');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ service: 'client-service', status: 'ok' });
});

app.use('/api/clients', clientRoutes);

const PORT = process.env.PORT || 4003;
app.listen(PORT, () => {
  console.log(`Client service running on port ${PORT}`);
});
