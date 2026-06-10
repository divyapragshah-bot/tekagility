const express = require('express')
const router = express.Router()
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const { authenticate, authorize } = require('../middleware/auth')

const uploadDir = path.join(__dirname, '../../uploads')
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true })

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
    cb(null, `${uniqueSuffix}${path.extname(file.originalname)}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp|pdf|svg/
    const ext = allowed.test(path.extname(file.originalname).toLowerCase())
    const mime = allowed.test(file.mimetype)
    if (ext && mime) return cb(null, true)
    cb(new Error('Only images and PDFs are allowed'))
  },
})

router.get('/', authenticate, async (req, res) => {
  try {
    const files = fs.readdirSync(uploadDir).map(name => {
      const stats = fs.statSync(path.join(uploadDir, name))
      return {
        name, url: `/uploads/${name}`,
        size: `${Math.round(stats.size / 1024)} KB`,
        createdAt: stats.birthtime,
      }
    })
    res.json({ success: true, data: files })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

router.post('/upload', authenticate, authorize('super_admin', 'content_admin', 'marketing_admin'), upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' })
  res.json({
    success: true,
    data: { name: req.file.filename, url: `/uploads/${req.file.filename}`, size: req.file.size, mimetype: req.file.mimetype },
  })
})

router.delete('/:filename', authenticate, authorize('super_admin', 'content_admin'), (req, res) => {
  const filePath = path.join(uploadDir, req.params.filename)
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath)
    res.json({ success: true, message: 'File deleted' })
  } else {
    res.status(404).json({ success: false, message: 'File not found' })
  }
})

module.exports = router
