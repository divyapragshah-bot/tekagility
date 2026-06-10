const express = require('express')
const router = express.Router()
const { body, validationResult } = require('express-validator')
const Lead = require('../modules/leads/Lead.model')
const { authenticate, authorize } = require('../middleware/auth')

// GET /api/leads
router.get('/', authenticate, async (req, res) => {
  try {
    const { page = 1, limit = 20, status, stage, service } = req.query
    const filter = {}
    if (status) filter.status = status
    if (stage) filter.stage = stage
    if (service) filter.service = service

    const leads = await Lead.find(filter)
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await Lead.countDocuments(filter)
    res.json({ success: true, data: leads, total, pages: Math.ceil(total / limit) })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// POST /api/leads
router.post('/', authenticate, authorize('super_admin', 'sales_admin'), [
  body('name').notEmpty(),
  body('email').isEmail(),
  body('company').notEmpty(),
], async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() })

  try {
    const lead = await Lead.create({ ...req.body, createdBy: req.user._id })
    res.status(201).json({ success: true, data: lead })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// GET /api/leads/:id
router.get('/:id', authenticate, async (req, res) => {
  const lead = await Lead.findById(req.params.id).populate('assignedTo', 'name email')
  if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' })
  res.json({ success: true, data: lead })
})

// PATCH /api/leads/:id
router.patch('/:id', authenticate, async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    )
    if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' })
    res.json({ success: true, data: lead })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// POST /api/leads/:id/notes
router.post('/:id/notes', authenticate, async (req, res) => {
  const lead = await Lead.findById(req.params.id)
  if (!lead) return res.status(404).json({ success: false, message: 'Lead not found' })

  lead.notes.push({ text: req.body.text, createdBy: req.user._id, createdAt: new Date() })
  await lead.save()
  res.json({ success: true, data: lead })
})

// DELETE /api/leads/:id
router.delete('/:id', authenticate, authorize('super_admin', 'sales_admin'), async (req, res) => {
  await Lead.findByIdAndDelete(req.params.id)
  res.json({ success: true, message: 'Lead deleted' })
})

module.exports = router
