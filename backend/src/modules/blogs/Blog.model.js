const mongoose = require('mongoose')

const BlogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: String,
  content: String,
  category: { type: String, required: true },
  tags: [String],
  status: { type: String, enum: ['draft', 'review', 'published'], default: 'draft' },
  author: { type: String, default: 'TekAgility Team' },
  featuredImage: String,
  views: { type: Number, default: 0 },
  metaTitle: String,
  metaDesc: String,
  publishedAt: Date,
  faqs: [{ question: String, answer: String }],
  schema: String,
}, { timestamps: true })

BlogSchema.pre('save', function (next) {
  if (this.status === 'published' && !this.publishedAt) this.publishedAt = new Date()
  if (!this.slug && this.title) this.slug = this.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
  next()
})

module.exports = mongoose.model('Blog', BlogSchema)
