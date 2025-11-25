// models/User.js

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  travelers: {
    type: Number,
    required: true,
  },
  departure: {
    type: Date,
    required: true,
  }
});

const User = mongoose.model('User', userSchema);

module.exports = User;
