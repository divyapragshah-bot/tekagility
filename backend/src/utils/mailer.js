const nodemailer = require('nodemailer')
const logger = require('../config/logger/winston')

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

const sendEmail = async ({ to, subject, html, text }) => {
  if (!process.env.SMTP_USER) {
    logger.warn('SMTP not configured — email not sent')
    return { success: false, reason: 'SMTP not configured' }
  }

  try {
    const info = await transporter.sendMail({
      from: `"TekAgility Systems" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
      to, subject, html, text,
    })
    logger.info(`Email sent: ${info.messageId}`)
    return { success: true, messageId: info.messageId }
  } catch (err) {
    logger.error(`Email error: ${err.message}`)
    throw err
  }
}

module.exports = { sendEmail }
