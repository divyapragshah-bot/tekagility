// ─── Company Info ─────────────────────────────────────────────────────────────
export const COMPANY = {
  name: 'TekAgility Systems',
  tagline: 'Intelligent. Scalable. Secure.',
  mission: 'Empowering Businesses. Enabling Intelligence. Driving Growth.',
  vision: 'To become a globally trusted innovation-driven technology partner empowering intelligent digital transformation worldwide.',
  email: 'info@tekagility.com',
  phone: '+91 99999 99999',
  address: 'Mumbai, Maharashtra, India',
  website: 'https://tekagility.com',
  linkedin: 'https://linkedin.com/company/tekagility',
  twitter: 'https://twitter.com/tekagility',
  founded: '2024',
}

// ─── Services ─────────────────────────────────────────────────────────────────
export const SERVICES = [
  { slug: 'digital-transformation', label: 'Digital Transformation' },
  { slug: 'cloud-solutions', label: 'Cloud Solutions' },
  { slug: 'cybersecurity', label: 'Cybersecurity' },
  { slug: 'ai-solutions', label: 'AI Solutions' },
  { slug: 'grc', label: 'GRC & Compliance' },
  { slug: 'dpdp-compliance', label: 'DPDP Compliance' },
  { slug: 'quantum-consulting', label: 'Quantum Consulting' },
  { slug: 'it-consulting', label: 'IT Consulting' },
  { slug: 'ai-soc', label: 'AI Powered SOC' },
  { slug: 'vapt', label: 'VAPT' },
  { slug: 'sase', label: 'SASE' },
]

// ─── Industries ───────────────────────────────────────────────────────────────
export const INDUSTRIES = [
  { slug: 'bfsi', label: 'Banking & BFSI' },
  { slug: 'cooperative-banks', label: 'Co-operative Banks' },
  { slug: 'nbfc', label: 'NBFC' },
  { slug: 'healthcare', label: 'Healthcare' },
  { slug: 'manufacturing', label: 'Manufacturing' },
  { slug: 'education', label: 'Education' },
  { slug: 'government', label: 'Government' },
  { slug: 'bpo', label: 'BPO & SME' },
]

// ─── Assessments ──────────────────────────────────────────────────────────────
export const ASSESSMENT_TYPES = [
  { slug: 'cybersecurity', label: 'Cybersecurity Assessment' },
  { slug: 'ai', label: 'AI Readiness Assessment' },
  { slug: 'cloud', label: 'Cloud Readiness Assessment' },
  { slug: 'digital-transformation', label: 'Digital Transformation Assessment' },
  { slug: 'dpdp', label: 'DPDP Readiness Assessment' },
]

// ─── Colors ───────────────────────────────────────────────────────────────────
export const COLORS = {
  blue: '#00D4FF',
  purple: '#7B2FBE',
  cyan: '#00F5FF',
  green: '#00FF88',
  gold: '#FFD700',
  orange: '#FF6B35',
  pink: '#E040FB',
  teal: '#26C6DA',
  dark: '#050510',
  darker: '#020208',
}

// ─── API ──────────────────────────────────────────────────────────────────────
export const API_BASE = import.meta.env.VITE_API_URL || '/api'

// ─── Lead Stages ──────────────────────────────────────────────────────────────
export const LEAD_STAGES = ['New', 'Qualified', 'Discovery', 'Demo Done', 'Proposal', 'Closing', 'Won', 'Lost']
export const LEAD_STATUSES = ['hot', 'warm', 'cold']
