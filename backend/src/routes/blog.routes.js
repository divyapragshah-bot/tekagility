const express = require('express')
const router = express.Router()
const Blog = require('../modules/blogs/Blog.model')
const { authenticate, authorize } = require('../middleware/auth')

// GET /api/blogs  (public)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, category, status = 'published' } = req.query
    const filter = { status }
    if (category) filter.category = category

    const blogs = await Blog.find(filter)
      .select('-content')
      .sort({ publishedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await Blog.countDocuments(filter)
    res.json({ success: true, data: blogs, total, pages: Math.ceil(total / limit) })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// GET /api/blogs/:slug  (public)
router.get('/:slug', async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug, status: 'published' })
    if (!blog) return res.status(404).json({ success: false, message: 'Post not found' })
    blog.views += 1
    await blog.save()
    res.json({ success: true, data: blog })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// POST /api/blogs  (admin)
router.post('/', authenticate, authorize('super_admin', 'content_admin'), async (req, res) => {
  try {
    const blog = await Blog.create({ ...req.body, author: req.user._id })
    res.status(201).json({ success: true, data: blog })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// PATCH /api/blogs/:id  (admin)
router.patch('/:id', authenticate, authorize('super_admin', 'content_admin'), async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    if (!blog) return res.status(404).json({ success: false, message: 'Post not found' })
    res.json({ success: true, data: blog })
  } catch (err) {
    res.status(500).json({ success: false, message: err.message })
  }
})

// DELETE /api/blogs/:id  (admin)
router.delete('/:id', authenticate, authorize('super_admin', 'content_admin'), async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id)
  res.json({ success: true, message: 'Post deleted' })
})

module.exports = router
