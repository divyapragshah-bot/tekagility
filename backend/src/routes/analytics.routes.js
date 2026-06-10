// analytics.routes.js
const express = require('express')
const router = express.Router()
const { authenticate, authorize } = require('../middleware/auth')

// POST /api/analytics/pageview  (public, called from frontend)
router.post('/pageview', async (req, res) => {
  // In production, this would store in MongoDB or push to analytics service
  res.json({ success: true })
})

// GET /api/analytics/summary  (admin)
router.get('/summary', authenticate, authorize('super_admin', 'marketing_admin', 'content_admin', 'sales_admin'), async (req, res) => {
  // Mock analytics data — replace with real MongoDB aggregation in production
  res.json({
    success: true,
    data: {
      totalVisitors: 18420,
      totalSessions: 24820,
      bounceRate: 38.2,
      avgSessionDuration: '4m 12s',
      topPages: [
        { page: '/', views: 5420 },
        { page: '/services/cybersecurity', views: 2840 },
        { page: '/services/ai-solutions', views: 2210 },
      ],
      trafficSources: { organic: 52, direct: 24, referral: 14, social: 10 },
    },
  })
})

module.exports = router
