const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

async function makeAdmin() {
  await mongoose.connect(process.env.MONGO_URI);
  const email = process.argv[2] || 'admin@example.com';
  const user = await User.findOneAndUpdate({ email }, { role: 'admin' }, { new: true });
  if (user) {
    console.log(`Success: ${user.email} is now an admin.`);
  } else {
    console.log(`Error: User with email "${email}" not found.`);
  }
  await mongoose.connection.close();
}

makeAdmin().catch(console.error);
