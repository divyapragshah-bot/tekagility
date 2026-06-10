const mongoose = require('mongoose')
const NewsletterSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  name: String,
  status: { type: String, enum: ['active', 'unsubscribed', 'bounced'], default: 'active' },
  tags: [String],
  source: { type: String, default: 'website' },
}, { timestamps: true })
module.exports = mongoose.model('Newsletter', NewsletterSchema)
