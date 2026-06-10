// ─── String helpers ───────────────────────────────────────────────────────────
export const slugify = (str) =>
  str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export const truncate = (str, max = 150) =>
  str.length <= max ? str : str.slice(0, max).trimEnd() + '…'

export const capitalize = (str) =>
  str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()

// ─── Date helpers ─────────────────────────────────────────────────────────────
export const formatDate = (date, options = {}) => {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric', ...options,
  })
}

export const timeAgo = (date) => {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000)
  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'week', seconds: 604800 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
  ]
  for (const i of intervals) {
    const count = Math.floor(seconds / i.seconds)
    if (count >= 1) return `${count} ${i.label}${count > 1 ? 's' : ''} ago`
  }
  return 'just now'
}

// ─── Number helpers ───────────────────────────────────────────────────────────
export const formatNumber = (n) =>
  new Intl.NumberFormat('en-IN').format(n)

export const formatCurrency = (amount, currency = 'INR') =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)

// ─── Validation helpers ───────────────────────────────────────────────────────
export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

export const isValidPhone = (phone) =>
  /^[+]?[\d\s\-()]{10,15}$/.test(phone)

// ─── CSS helpers ──────────────────────────────────────────────────────────────
export const cn = (...classes) => classes.filter(Boolean).join(' ')

// ─── SEO helpers ──────────────────────────────────────────────────────────────
export const buildOGMeta = ({ title, description, image, url }) => ({
  'og:title': title,
  'og:description': description,
  'og:image': image || 'https://tekagility.com/og-image.jpg',
  'og:url': url || 'https://tekagility.com',
  'og:type': 'website',
  'twitter:card': 'summary_large_image',
  'twitter:title': title,
  'twitter:description': description,
})

// ─── Schema helpers ───────────────────────────────────────────────────────────
export const buildServiceSchema = (service) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.title,
  provider: {
    '@type': 'Organization',
    name: 'TekAgility Systems',
    url: 'https://tekagility.com',
  },
  description: service.overview,
  areaServed: 'India',
  serviceType: service.title,
})

export const buildFAQSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
})
