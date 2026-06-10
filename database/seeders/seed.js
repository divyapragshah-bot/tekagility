require('dotenv').config({ path: '../../../.env' })
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/tekagility'

const UserSchema = new mongoose.Schema({
  name: String, email: { type: String, unique: true }, password: String, role: String,
  isActive: { type: Boolean, default: true }, lastLogin: Date,
}, { timestamps: true })

const User = mongoose.model('User', UserSchema)

const seed = async () => {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    // Clear existing users
    await User.deleteMany({})

    const users = [
      { name: 'Pragnesh Shah', email: 'admin@tekagility.com', password: await bcrypt.hash('Admin@123', 12), role: 'super_admin' },
      { name: 'Marketing Admin', email: 'marketing@tekagility.com', password: await bcrypt.hash('Marketing@123', 12), role: 'marketing_admin' },
      { name: 'Content Admin', email: 'content@tekagility.com', password: await bcrypt.hash('Content@123', 12), role: 'content_admin' },
      { name: 'Sales Admin', email: 'sales@tekagility.com', password: await bcrypt.hash('Sales@123', 12), role: 'sales_admin' },
    ]

    await User.insertMany(users)
    console.log('✅ Seeded', users.length, 'users')
    console.log('---')
    console.log('Admin login: admin@tekagility.com / Admin@123')
    console.log('---')

    await mongoose.disconnect()
    process.exit(0)
  } catch (err) {
    console.error('❌ Seeder error:', err.message)
    process.exit(1)
  }
}

seed()
