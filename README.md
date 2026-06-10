# TekAgility Systems — AI-First Platform

> **Intelligent. Scalable. Secure.**

A world-class, premium, AI-native IT consulting and technology company website for TekAgility Systems — built with React, Vite, Three.js, Framer Motion, Node.js, Express, and MongoDB.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- MongoDB 7+ (or MongoDB Atlas)
- npm 10+

### 1. Install Dependencies

```bash
# Web frontend
cd apps/web && npm install

# Admin panel
cd ../admin && npm install

# Backend
cd ../../backend && npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your MongoDB URI, SMTP settings, JWT secret
```

### 3. Seed Database

```bash
cd database/seeders
node seed.js
```

### 4. Start Development

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Web
cd apps/web && npm run dev

# Terminal 3 — Admin
cd apps/admin && npm run dev
```

**URLs:**
- 🌐 Website: http://localhost:3000
- 🔐 Admin: http://localhost:3001
- 🔧 API: http://localhost:5000

### Admin Login (Demo)
| Role | Email | Password |
|------|-------|----------|
| Super Admin | admin@tekagility.com | Admin@123 |
| Marketing Admin | marketing@tekagility.com | Marketing@123 |
| Content Admin | content@tekagility.com | Content@123 |
| Sales Admin | sales@tekagility.com | Sales@123 |

---

## 🐳 Docker Deployment

```bash
# Build and run all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

---

## 📁 Project Structure

```
tekagility-platform/
├── apps/
│   ├── web/              # Public website (React + Vite)
│   │   └── src/
│   │       ├── app/      # App root and routing
│   │       ├── pages/    # All page components
│   │       ├── features/ # Feature sections (home, about, etc.)
│   │       ├── components/
│   │       │   ├── ui/   # GridGlowBackground, etc.
│   │       │   ├── 3d/   # NeuralOrb, ParticleField
│   │       │   ├── animations/  # CursorGlow
│   │       │   └── shared/  # Navbar, Footer
│   │       └── styles/   # Global CSS
│   │
│   └── admin/            # Admin panel (React + Vite)
│       └── src/
│           ├── app/      # Admin routing
│           ├── layouts/  # AdminLayout (sidebar)
│           ├── pages/    # Dashboard, Leads, Blogs, etc.
│           └── modules/  # Auth store (Zustand)
│
├── backend/              # Express.js API
│   └── src/
│       ├── config/       # DB, logger
│       ├── modules/      # User, Lead, Blog, Contact models
│       ├── routes/       # All API routes
│       ├── middleware/   # Auth, error handler
│       └── utils/        # Mailer
│
├── database/
│   └── seeders/          # Database seeder
│
├── infrastructure/
│   ├── nginx/            # Nginx config
│   └── docker/           # Dockerfiles
│
├── docker-compose.yml
├── .env
└── README.md
```

---

## 🎨 Design System

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| `tek-blue` | `#00D4FF` | Primary accent, links |
| `tek-purple` | `#7B2FBE` | Secondary accent |
| `tek-cyan` | `#00F5FF` | Highlights |
| `tek-green` | `#00FF88` | Success, CTA |
| `tek-dark` | `#050510` | Background |

### CSS Classes
- `.glass` — Glassmorphism card
- `.glass-strong` — Strong glass with blue tint
- `.gradient-text` — Blue→Purple→Cyan gradient text
- `.btn-primary` — Cyber-clipped primary button
- `.btn-ghost` — Ghost outline button
- `.card-tek` — Interactive hover card
- `.tag-tek` — Pill badge
- `.bg-grid` — Dot grid background
- `.glow-blue` — Blue box shadow glow

---

## 🔌 API Reference

### Public Endpoints
| Method | Path | Description |
|--------|------|-------------|
| POST | /api/contact | Submit contact form |
| POST | /api/assessment | Submit readiness assessment |
| POST | /api/newsletter/subscribe | Subscribe to newsletter |
| GET | /api/blogs | List published blog posts |
| GET | /api/blogs/:slug | Get single blog post |

### Admin Endpoints (JWT required)
| Method | Path | Description |
|--------|------|-------------|
| POST | /api/auth/login | Admin login |
| GET | /api/auth/me | Get current user |
| GET | /api/leads | List all leads |
| POST | /api/leads | Create lead |
| PATCH | /api/leads/:id | Update lead |
| GET | /api/users | List users (super_admin) |
| GET | /api/analytics/summary | Analytics data |
| GET | /api/contact | List contact submissions |

---

## 🛡️ Security Features

- JWT authentication with role-based access control (RBAC)
- Helmet.js security headers
- Rate limiting (global + per-endpoint)
- Input validation (express-validator)
- Password hashing (bcryptjs, 12 rounds)
- CORS configured for specific origins
- Nginx SSL termination and IP allowlisting

---

## 📈 SEO & GEO Features

- Dynamic meta tags (React Helmet Async)
- OpenGraph and Twitter Cards
- JSON-LD structured data (Organization, Service, FAQ, Breadcrumb)
- AI-search optimized GEO pages
- Sitemap.xml generation via `/api/seo/sitemap.xml`

---

## 🏗️ Adding New Pages

1. Create `apps/web/src/pages/NewPage.jsx`
2. Add route in `apps/web/src/app/App.jsx`
3. Add navigation link in `apps/web/src/components/shared/Navbar.jsx`

---

## 📄 License

Copyright © 2024 TekAgility Systems Pvt. Ltd. All rights reserved.
