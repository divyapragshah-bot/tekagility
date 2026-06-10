const mongoose = require('mongoose')

const NoteSchema = new mongoose.Schema({
  text: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
})

const LeadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  company: { type: String, required: true },
  service: String,
  status: { type: String, enum: ['hot', 'warm', 'cold'], default: 'warm' },
  stage: { type: String, enum: ['Qualified', 'Discovery', 'Demo Done', 'Proposal', 'Closing', 'Won', 'Lost'], default: 'Qualified' },
  value: String,
  source: { type: String, enum: ['website', 'referral', 'linkedin', 'email', 'cold_call', 'assessment', 'other'], default: 'website' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  notes: [NoteSchema],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true })

module.exports = mongoose.model('Lead', LeadSchema)
