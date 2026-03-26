const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require('dotenv').config();

const path = require('path');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '/')));

console.log('🔗 MongoDB:', process.env.MONGO_URI || 'No URI set');
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Error:", err.message));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/enquiry', require('./routes/enquiry'));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

app.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, 'register.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

