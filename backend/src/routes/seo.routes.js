const express = require('express')
const router = express.Router()
const { authenticate, authorize } = require('../middleware/auth')
const SEO = require('../modules/seo/SEO.model')

router.get('/', authenticate, async (req, res) => {
  const pages = await SEO.find().sort({ page: 1 })
  res.json({ success: true, data: pages })
})

router.post('/', authenticate, authorize('super_admin', 'marketing_admin'), async (req, res) => {
  try {
    const seo = await SEO.findOneAndUpdate({ url: req.body.url }, req.body, { upsert: true, new: true })
    res.json({ success: true, data: seo })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

router.get('/sitemap.xml', async (req, res) => {
  const pages = await SEO.find({ status: 'active' })
  const urls = pages.map(p => `
    <url>
      <loc>https://tekagility.com${p.url}</loc>
      <lastmod>${p.updatedAt?.toISOString().slice(0, 10) || new Date().toISOString().slice(0, 10)}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>${p.url === '/' ? '1.0' : '0.8'}</priority>
    </url>`).join('')

  res.setHeader('Content-Type', 'text/xml')
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`)
})

module.exports = router
