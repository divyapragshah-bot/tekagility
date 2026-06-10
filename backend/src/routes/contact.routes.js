const express = require('express')
const router = express.Router()
const { body, validationResult } = require('express-validator')
const Contact = require('../modules/contact/Contact.model')
const { sendEmail } = require('../utils/mailer')
const { authenticate, authorize } = require('../middleware/auth')

// POST /api/contact  (public)
router.post('/', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters'),
], async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() })

  try {
    const contact = await Contact.create({
      ...req.body,
      ip: req.ip,
      userAgent: req.get('user-agent'),
    })

    // Notify admin
    await sendEmail({
      to: process.env.ADMIN_EMAIL || 'info@tekagility.com',
      subject: `New Contact: ${req.body.name} — ${req.body.service || 'General'}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><b>Name:</b> ${req.body.name}</p>
        <p><b>Email:</b> ${req.body.email}</p>
        <p><b>Company:</b> ${req.body.company || '—'}</p>
        <p><b>Service:</b> ${req.body.service || '—'}</p>
        <p><b>Message:</b></p>
        <p>${req.body.message}</p>
      `,
    }).catch(() => {}) // Don't fail on email error

    res.status(201).json({ success: true, message: 'Message received. We will contact you shortly.' })
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to submit. Please try again.' })
  }
})

// GET /api/contact  (admin)
router.get('/', authenticate, authorize('super_admin', 'sales_admin'), async (req, res) => {
  const { page = 1, limit = 20, status } = req.query
  const filter = status ? { status } : {}
  const contacts = await Contact.find(filter).sort({ createdAt: -1 }).limit(limit * 1).skip((page - 1) * limit)
  const total = await Contact.countDocuments(filter)
  res.json({ success: true, data: contacts, total, pages: Math.ceil(total / limit) })
})

// PATCH /api/contact/:id (admin)
router.patch('/:id', authenticate, authorize('super_admin', 'sales_admin'), async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true })
  if (!contact) return res.status(404).json({ success: false, message: 'Contact not found' })
  res.json({ success: true, data: contact })
})

// DELETE /api/contact/:id (admin)
router.delete('/:id', authenticate, authorize('super_admin'), async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id)
  res.json({ success: true, message: 'Deleted successfully' })
})

module.exports = router
