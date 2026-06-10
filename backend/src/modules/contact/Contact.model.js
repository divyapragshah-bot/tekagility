const mongoose = require('mongoose')
const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String, company: String, service: String,
  message: { type: String, required: true },
  status: { type: String, enum: ['new','read','replied','archived'], default: 'new' },
  ip: String, userAgent: String, convertedToLead: { type: Boolean, default: false },
}, { timestamps: true })
module.exports = mongoose.model('Contact', ContactSchema)
