const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const User = require('./models/User');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ service: 'auth-service', status: 'ok' });
});

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 4001;

const seedDefaultAdmin = async () => {
  const email = process.env.ADMIN_EMAIL || 'admin@hotel.com';
  const password = process.env.ADMIN_PASSWORD || 'admin123';
  const name = process.env.ADMIN_NAME || 'Admin';
  const role = process.env.ADMIN_ROLE || 'admin';

  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`Default admin already exists: ${email}`);
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await User.create({
    name,
    email,
    password: hashedPassword,
    role: role === 'employee' ? 'employee' : 'admin'
  });

  console.log(`Default admin created: ${email}`);
};

const startServer = async () => {
  await connectDB();
  await seedDefaultAdmin();

  app.listen(PORT, () => {
    console.log(`Auth service running on port ${PORT}`);
  });
};

startServer();
