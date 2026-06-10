const mongoose = require('mongoose')
const logger = require('../logger/winston')

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/tekagility', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    logger.info(`✅ MongoDB connected: ${conn.connection.host}`)
  } catch (err) {
    logger.error(`❌ MongoDB connection error: ${err.message}`)
    process.exit(1)
  }
}

mongoose.connection.on('disconnected', () => logger.warn('⚠️ MongoDB disconnected'))
mongoose.connection.on('reconnected', () => logger.info('✅ MongoDB reconnected'))

module.exports = connectDB
