const mongoose = require('mongoose')

const NoteSchema = new mongoose.Schema({
  text: { type: String, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
})

const ActivitySchema = new mongoose.Schema({
  action: String,
  detail: String,
  performedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
})

const LeadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String },
    company: { type: String, required: true, trim: true },
    designation: { type: String },
    service: {
      type: String,
      enum: [
        'Digital Transformation', 'Cloud Solutions', 'Cybersecurity',
        'AI Solutions', 'GRC', 'DPDP Compliance', 'Quantum Consulting',
        'IT Consulting', 'AI SOC', 'VAPT', 'SASE', 'Other',
      ],
    },
    industry: {
      type: String,
      enum: ['BFSI', 'Healthcare', 'Manufacturing', 'Education', 'Government', 'Co-operative Bank', 'NBFC', 'BPO', 'SME', 'Other'],
    },
    status: { type: String, enum: ['hot', 'warm', 'cold'], default: 'warm' },
    stage: {
      type: String,
      enum: ['New', 'Qualified', 'Discovery', 'Demo Done', 'Proposal', 'Closing', 'Won', 'Lost'],
      default: 'New',
    },
    estimatedValue: { type: String },
    expectedCloseDate: { type: Date },
    source: {
      type: String,
      enum: ['website', 'referral', 'linkedin', 'email', 'cold_call', 'assessment', 'event', 'other'],
      default: 'website',
    },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    notes: [NoteSchema],
    activities: [ActivitySchema],
    tags: [String],
    isConverted: { type: Boolean, default: false },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
)

LeadSchema.index({ email: 1, company: 1 })
LeadSchema.index({ status: 1, stage: 1 })
LeadSchema.index({ assignedTo: 1 })

module.exports = mongoose.model('Lead', LeadSchema)
