const express = require('express');
const connectDB = require('./config/database');
const formRoutes = require('./routes/formRoutes');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(express.json());

app.use('/api', formRoutes);

app.listen(PORT, () => {
  console.log(`Form Response Server is running on http://localhost:${PORT}`);
});
