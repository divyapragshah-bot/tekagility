# TekAgility Platform — Architecture Documentation

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         NGINX (Port 80/443)                     │
│                     Reverse Proxy + SSL Termination             │
└─────────────┬───────────────┬───────────────────────────────────┘
              │               │                │
              ▼               ▼                ▼
        ┌──────────┐   ┌──────────┐   ┌──────────────┐
        │  Web App │   │  Admin   │   │  Backend API │
        │  React   │   │  React   │   │  Express.js  │
        │  Port 80 │   │  Port 80 │   │  Port 5000   │
        └──────────┘   └──────────┘   └──────┬───────┘
                                             │
                              ┌──────────────┤
                              │              │
                              ▼              ▼
                       ┌──────────┐   ┌──────────┐
                       │ MongoDB  │   │  Redis   │
                       │ Port 27017│  │ Port 6379│
                       └──────────┘   └──────────┘
```

## Frontend Architecture

### Web App (`apps/web`)
- **Framework**: React 18 + Vite
- **Routing**: React Router v6
- **State**: Zustand
- **Animations**: Framer Motion + GSAP + Three.js
- **Styling**: Tailwind CSS v3 (custom design tokens)
- **Smooth Scroll**: Lenis

### Component Structure
```
components/
├── ui/          # Reusable UI (GridGlowBackground, NotificationContainer)
├── 3d/          # Three.js components (NeuralOrb, ParticleField)
├── animations/  # Motion effects (CursorGlow)
├── forms/       # Form components
├── seo/         # SEO components (SEOHead)
└── shared/      # Global layout pieces (Navbar, Footer, NewsletterBar)
```

### Design System
- Dark theme: `#050510` background
- Primary: `#00D4FF` (cyan-blue)
- Secondary: `#7B2FBE` (purple)
- Glassmorphism: `backdrop-filter: blur(20px)` with low-opacity borders
- Cyber clip-path: `polygon(0 0, calc(100% - 12px) 0, 100% 12px, ...)`

## Backend Architecture

### API Design
- RESTful API with Express.js
- JWT authentication + RBAC
- Rate limiting per endpoint
- Input validation (express-validator)
- Error handling middleware

### Module Structure
```
backend/src/
├── config/       # DB, Redis, Logger configuration
├── modules/      # Domain models (User, Lead, Blog, Contact...)
├── routes/       # Route definitions
├── middleware/   # Auth, error handling, rate limiting
└── utils/        # Mailer, helpers
```

### Database Design
- **MongoDB** with Mongoose ODM
- Indexes on frequently queried fields
- Compound indexes for performance
- Soft deletes where applicable

## Security Architecture

| Layer | Mechanism |
|-------|-----------|
| Transport | HTTPS/TLS via Nginx |
| Authentication | JWT (7-day expiry) |
| Authorization | RBAC (4 roles) |
| Input | express-validator + Mongoose schema validation |
| Rate Limiting | Per-endpoint rate limiting |
| Headers | Helmet.js (HSTS, CSP, XSS protection) |
| CORS | Origin whitelist |

## Deployment Architecture

### Docker Services
1. **mongodb** — Database
2. **redis** — Session/cache store
3. **backend** — Express.js API
4. **web** — React web app
5. **admin** — React admin panel
6. **nginx** — Reverse proxy + SSL

### AWS Deployment
- EC2 t3.medium (recommended minimum)
- MongoDB Atlas or self-hosted
- S3 for media uploads
- CloudFront CDN for static assets
- Route 53 for DNS

## Performance Targets
- Lighthouse Score: 95+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.5s
- Core Web Vitals: All green
