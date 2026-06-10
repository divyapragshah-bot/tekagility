// ─── Contact form validation ──────────────────────────────────────────────────
export const validateContact = (data) => {
  const errors = {}

  if (!data.name?.trim()) errors.name = 'Name is required'
  else if (data.name.trim().length < 2) errors.name = 'Name must be at least 2 characters'

  if (!data.email?.trim()) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email address'

  if (!data.message?.trim()) errors.message = 'Message is required'
  else if (data.message.trim().length < 10) errors.message = 'Message must be at least 10 characters'

  if (data.phone && !/^[+]?[\d\s\-()]{10,15}$/.test(data.phone)) {
    errors.phone = 'Enter a valid phone number'
  }

  return { isValid: Object.keys(errors).length === 0, errors }
}

// ─── Newsletter validation ────────────────────────────────────────────────────
export const validateNewsletter = (data) => {
  const errors = {}
  if (!data.email?.trim()) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email'
  return { isValid: Object.keys(errors).length === 0, errors }
}

// ─── Lead form validation ─────────────────────────────────────────────────────
export const validateLead = (data) => {
  const errors = {}
  if (!data.name?.trim()) errors.name = 'Name is required'
  if (!data.email?.trim()) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Invalid email'
  if (!data.company?.trim()) errors.company = 'Company is required'
  return { isValid: Object.keys(errors).length === 0, errors }
}
