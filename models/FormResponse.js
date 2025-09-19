const mongoose = require('mongoose');

// Define a schema for form responses
const formResponseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phonenumber: {
    type: String,
    required: true,
    trim: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

const FormResponse = mongoose.model('FormResponse', formResponseSchema);

module.exports = FormResponse;
