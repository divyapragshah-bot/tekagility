const mongoose = require('mongoose')

// ─── Blog ────────────────────────────────────────────────────────────────────
const FAQSchema = new mongoose.Schema({ question: String, answer: String })

const BlogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  excerpt: String,
  content: { type: String },
  category: {
    type: String,
    enum: ['AI & ML', 'Cybersecurity', 'Cloud', 'BFSI', 'DPDP', 'Quantum', 'Digital Transformation', 'GRC', 'General'],
    required: true,
  },
  tags: [String],
  status: { type: String, enum: ['draft', 'review', 'published'], default: 'draft' },
  author: { type: String, default: 'TekAgility Team' },
  featuredImage: String,
  views: { type: Number, default: 0 },
  readTime: String,
  metaTitle: String,
  metaDesc: String,
  ogImage: String,
  faqs: [FAQSchema],
  schema: String,
  publishedAt: Date,
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true })

BlogSchema.pre('save', function (next) {
  if (this.status === 'published' && !this.publishedAt) this.publishedAt = new Date()
  if (!this.slug && this.title) {
    this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  }
  next()
})

BlogSchema.index({ slug: 1 })
BlogSchema.index({ status: 1, publishedAt: -1 })
BlogSchema.index({ category: 1 })

mongoose.model('Blog', BlogSchema)

// ─── Contact ─────────────────────────────────────────────────────────────────
const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  company: String,
  service: String,
  message: { type: String, required: true },
  status: { type: String, enum: ['new', 'read', 'replied', 'archived'], default: 'new' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  convertedToLead: { type: Boolean, default: false },
  leadId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' },
  ip: String,
  userAgent: String,
}, { timestamps: true })

ContactSchema.index({ status: 1, createdAt: -1 })
mongoose.model('Contact', ContactSchema)

// ─── Assessment ───────────────────────────────────────────────────────────────
const AssessmentSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['cybersecurity', 'ai', 'cloud', 'digital-transformation', 'dpdp', 'other'],
    required: true,
  },
  answers: { type: Map, of: String },
  contact: {
    name: String,
    email: String,
    company: String,
    phone: String,
  },
  score: Number,
  reportUrl: String,
  reportSent: { type: Boolean, default: false },
  convertedToLead: { type: Boolean, default: false },
  ip: String,
}, { timestamps: true })

mongoose.model('Assessment', AssessmentSchema)

// ─── Analytics ────────────────────────────────────────────────────────────────
const PageViewSchema = new mongoose.Schema({
  page: { type: String, required: true },
  referrer: String,
  userAgent: String,
  ip: String,
  sessionId: String,
  duration: Number,
  country: String,
  device: { type: String, enum: ['desktop', 'mobile', 'tablet'] },
  source: { type: String, enum: ['organic', 'direct', 'referral', 'social', 'email', 'other'], default: 'direct' },
}, { timestamps: true })

PageViewSchema.index({ page: 1, createdAt: -1 })
PageViewSchema.index({ createdAt: -1 })
mongoose.model('PageView', PageViewSchema)

// ─── SEO ──────────────────────────────────────────────────────────────────────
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
  robotsMeta: { type: String, default: 'index, follow' },
  structuredData: [{ type: { type: String }, data: Object }],
  faqs: [{ question: String, answer: String }],
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  seoScore: { type: Number, default: 0, min: 0, max: 100 },
  issues: [String],
}, { timestamps: true })

mongoose.model('SEO', SEOSchema)

// ─── GEO ──────────────────────────────────────────────────────────────────────
const GEOSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  url: String,
  targetQuery: String,
  aiEngines: [{ type: String, enum: ['ChatGPT', 'Gemini', 'Claude', 'Copilot', 'Perplexity'] }],
  content: String,
  expertInsights: [{ question: String, answer: String }],
  faqs: [{ question: String, answer: String }],
  structuredData: String,
  geoScore: { type: Number, default: 0 },
  status: { type: String, enum: ['active', 'draft', 'inactive'], default: 'draft' },
}, { timestamps: true })

mongoose.model('GEO', GEOSchema)

module.exports = {
  Blog: mongoose.model('Blog'),
  Contact: mongoose.model('Contact'),
  Assessment: mongoose.model('Assessment'),
  PageView: mongoose.model('PageView'),
  SEO: mongoose.model('SEO'),
  GEO: mongoose.model('GEO'),
}
