const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');

dotenv.config();

const app = express();
app.use(cors({
  origin: 'http://localhost:8081', // frontend origin
  methods: ['GET','POST','PUT','DELETE'],
  credentials: true // if you need cookies
}));
app.use(express.json());
app.use('/chatapp/auth', authRoutes);

module.exports = app;
