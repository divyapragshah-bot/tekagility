const mongoose = require('mongoose')
const SEOSchema = new mongoose.Schema({
  page: String,
  url: { type: String, required: true, unique: true },
  metaTitle: String, metaDesc: String,
  ogTitle: String, ogDesc: String, ogImage: String,
  twitterCard: { type: String, default: 'summary_large_image' },
  canonical: String, schema: String,
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  seoScore: { type: Number, default: 0 },
}, { timestamps: true })
module.exports = mongoose.model('SEO', SEOSchema)
