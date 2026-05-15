const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const User     = require('./models/User');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const hashed = await bcrypt.hash('admin123', 10);
  await User.deleteOne({ email: 'admin@shop.com' });
  await User.create({ name: 'Admin', email: 'admin@shop.com', password: hashed, role: 'admin' });
  console.log('Admin created: admin@shop.com / admin123');
  process.exit();
});