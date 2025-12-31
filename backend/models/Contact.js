const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  address: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  phone1: {
    type: String,
    required: true
  },
  phone2: {
    type: String,
    default: ''
  },
  email: {
    type: String,
    required: true
  },
  mapLatitude: {
    type: Number,
    default: 40.74383
  },
  mapLongitude: {
    type: Number,
    default: 29.97192
  },
  whatsapp: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Contact', contactSchema);






