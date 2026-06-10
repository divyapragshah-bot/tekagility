module.exports = {
  ROLES: {
    SUPER_ADMIN: 'super_admin',
    MARKETING_ADMIN: 'marketing_admin',
    CONTENT_ADMIN: 'content_admin',
    SALES_ADMIN: 'sales_admin',
  },

  LEAD_STAGES: ['New', 'Qualified', 'Discovery', 'Demo Done', 'Proposal', 'Closing', 'Won', 'Lost'],

  LEAD_STATUSES: ['hot', 'warm', 'cold'],

  SERVICES: [
    'Digital Transformation', 'Cloud Solutions', 'Cybersecurity',
    'AI Solutions', 'GRC', 'DPDP Compliance', 'Quantum Consulting',
    'IT Consulting', 'AI SOC', 'VAPT', 'SASE', 'Other',
  ],

  INDUSTRIES: [
    'BFSI', 'Healthcare', 'Manufacturing', 'Education',
    'Government', 'Co-operative Bank', 'NBFC', 'BPO', 'SME', 'Other',
  ],

  ASSESSMENT_TYPES: ['cybersecurity', 'ai', 'cloud', 'digital-transformation', 'dpdp', 'other'],

  BLOG_CATEGORIES: [
    'AI & ML', 'Cybersecurity', 'Cloud', 'BFSI',
    'DPDP', 'Quantum', 'Digital Transformation', 'GRC', 'General',
  ],

  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500,
  },

  JWT: {
    EXPIRES_IN: '7d',
    REFRESH_EXPIRES_IN: '30d',
  },

  RATE_LIMITS: {
    GLOBAL: { windowMs: 15 * 60 * 1000, max: 100 },
    CONTACT: { windowMs: 60 * 1000, max: 5 },
    AUTH: { windowMs: 15 * 60 * 1000, max: 10 },
  },

  PAGINATION: {
    DEFAULT_LIMIT: 20,
    MAX_LIMIT: 100,
  },
}
