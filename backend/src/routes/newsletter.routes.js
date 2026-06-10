const express = require('express')
const router = express.Router()
const { body, validationResult } = require('express-validator')
const Newsletter = require('../modules/newsletter/Newsletter.model')
const { authenticate, authorize } = require('../middleware/auth')

// POST /api/newsletter/subscribe  (public)
router.post('/subscribe', [
  body('email').isEmail().normalizeEmail(),
], async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(400).json({ success: false, message: 'Valid email required' })

  try {
    const existing = await Newsletter.findOne({ email: req.body.email })
    if (existing) {
      if (existing.status === 'unsubscribed') {
        existing.status = 'active'
        await existing.save()
        return res.json({ success: true, message: 'You have been re-subscribed!' })
      }
      return res.json({ success: true, message: 'Already subscribed!' })
    }
    await Newsletter.create({ email: req.body.email, name: req.body.name, tags: req.body.tags || [] })
    res.status(201).json({ success: true, message: 'Subscribed successfully!' })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Subscription failed' })
  }
})

// GET /api/newsletter  (admin)
router.get('/', authenticate, authorize('super_admin', 'marketing_admin'), async (req, res) => {
  const { page = 1, limit = 50 } = req.query
  const subs = await Newsletter.find({ status: 'active' }).sort({ createdAt: -1 }).limit(limit * 1).skip((page - 1) * limit)
  const total = await Newsletter.countDocuments({ status: 'active' })
  res.json({ success: true, data: subs, total })
})

// DELETE /api/newsletter/:id  (admin)
router.delete('/:id', authenticate, authorize('super_admin', 'marketing_admin'), async (req, res) => {
  await Newsletter.findByIdAndUpdate(req.params.id, { status: 'unsubscribed' })
  res.json({ success: true, message: 'Unsubscribed' })
})

module.exports = router
