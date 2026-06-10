// user.routes.js
const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const User = require('../modules/users/User.model')
const { authenticate, authorize } = require('../middleware/auth')

router.get('/', authenticate, authorize('super_admin'), async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 })
  res.json({ success: true, data: users })
})

router.post('/', authenticate, authorize('super_admin'), async (req, res) => {
  try {
    const hashedPwd = await bcrypt.hash(req.body.password, 12)
    const user = await User.create({ ...req.body, password: hashedPwd })
    const { password, ...safeUser } = user.toObject()
    res.status(201).json({ success: true, data: safeUser })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

router.patch('/:id', authenticate, authorize('super_admin'), async (req, res) => {
  const { password, ...data } = req.body
  if (password) data.password = await bcrypt.hash(password, 12)
  const user = await User.findByIdAndUpdate(req.params.id, data, { new: true }).select('-password')
  res.json({ success: true, data: user })
})

router.delete('/:id', authenticate, authorize('super_admin'), async (req, res) => {
  if (req.user._id.toString() === req.params.id) return res.status(400).json({ success: false, message: 'Cannot delete yourself' })
  await User.findByIdAndDelete(req.params.id)
  res.json({ success: true, message: 'User deleted' })
})

module.exports = router
