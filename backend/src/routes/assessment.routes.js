// assessment.routes.js
const express = require('express')
const router = express.Router()
const Assessment = require('../modules/leads/Assessment.model')
const { sendEmail } = require('../utils/mailer')

router.post('/', async (req, res) => {
  try {
    const assessment = await Assessment.create({ ...req.body, ip: req.ip })
    await sendEmail({
      to: process.env.ADMIN_EMAIL || 'info@tekagility.com',
      subject: `New ${req.body.type} Assessment — ${req.body.contact?.name}`,
      html: `<h2>Assessment Completed</h2><pre>${JSON.stringify(req.body, null, 2)}</pre>`,
    }).catch(() => {})
    res.status(201).json({ success: true, message: 'Assessment submitted. Check your email for your report.' })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

router.get('/', require('../middleware/auth').authenticate, async (req, res) => {
  const assessments = await Assessment.find().sort({ createdAt: -1 }).limit(50)
  res.json({ success: true, data: assessments })
})

module.exports = router
