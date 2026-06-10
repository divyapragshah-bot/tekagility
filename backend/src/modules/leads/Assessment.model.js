const mongoose = require('mongoose')

const AssessmentSchema = new mongoose.Schema({
  type: { type: String, required: true },
  answers: { type: Map, of: String },
  contact: { name: String, email: String, company: String, phone: String },
  ip: String,
  reportSent: { type: Boolean, default: false },
}, { timestamps: true })

module.exports = mongoose.model('Assessment', AssessmentSchema)
