const mongoose = require('mongoose')

// Contact
const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  company: String,
  service: String,
  message: { type: String, required: true },
  status: { type: String, enum: ['new', 'read', 'replied', 'archived'], default: 'new' },
  ip: String,
  userAgent: String,
  convertedToLead: { type: Boolean, default: false },
}, { timestamps: true })

mongoose.model('Contact', ContactSchema)

// Newsletter
const NewsletterSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  name: String,
  status: { type: String, enum: ['active', 'unsubscribed', 'bounced'], default: 'active' },
  tags: [String],
  source: { type: String, default: 'website' },
}, { timestamps: true })

mongoose.model('Newsletter', NewsletterSchema)

// SEO
const SEOSchema = new mongoose.Schema({
  page: String,
  url: { type: String, required: true, unique: true },
  metaTitle: String,
  metaDesc: String,
  ogTitle: String,
  ogDesc: String,
  ogImage: String,
  twitterCard: { type: String, default: 'summary_large_image' },
  canonical: String,
  schema: String,
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  seoScore: { type: Number, default: 0 },
}, { timestamps: true })

mongoose.model('SEO', SEOSchema)

module.exports = {
  Contact: mongoose.model('Contact'),
  Newsletter: mongoose.model('Newsletter'),
  SEO: mongoose.model('SEO'),
}
