# System Architecture

This document provides an overview of the portfolio website's architecture, design decisions, and technology stack.

## Table of Contents

- [High-Level Architecture](#high-level-architecture)
- [Frontend Architecture](#frontend-architecture)
- [Backend Architecture](#backend-architecture)
- [Data Flow](#data-flow)
- [Security Architecture](#security-architecture)
- [Design Patterns](#design-patterns)
- [Performance Considerations](#performance-considerations)

---

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                 ┌──────────▼──────────┐
                 │   Vercel CDN         │
                 │  (Static Hosting)    │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼──────────┐
                 │   React Frontend    │
                 │   (Vite + React)    │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼──────────┐
                 │    Axios HTTP       │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼──────────┐
                 │  Express Backend    │
                 │   (Render.com)      │
                 └──────────┬───────────┘
                            │
                 ┌──────────▼──────────┐
                 │  Google Sheets API  │
                 │   (Data Storage)    │
                 └─────────────────────┘
```

### Technology Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18 + Vite | UI framework and build tool |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **Animations** | Framer Motion + GSAP | Declarative and timeline animations |
| **Form** | React Hook Form + Zod | Form state and validation |
| **HTTP** | Axios | API requests |
| **Backend** | Express.js | REST API server |
| **Validation** | Zod | Schema validation |
| **Security** | Helmet + CORS + Rate Limiting | API security |
| **Database** | Google Sheets API | Contact form storage |
| **Hosting (FE)** | Vercel | Static site hosting + CDN |
| **Hosting (BE)** | Render.com | Backend API hosting |

---

## Frontend Architecture

### Component Hierarchy

```
App
├── HomePage
│   ├── Header (Sticky Navigation)
│   ├── HeroSection
│   │   ├── Animated Canvas Background
│   │   ├── GSAP Text Reveals
│   │   └── CTA Buttons
│   ├── ServicesSection
│   │   └── ServiceCard (x6)
│   │       ├── Glassmorphism Effect
│   │       └── Icon + Description
│   ├── PortfolioSection
│   │   ├── Filter Buttons
│   │   └── PortfolioCard (x4)
│   │       ├── Image with Hover Overlay
│   │       └── Technology Tags
│   ├── ContactSection
│   │   ├── Contact Info Cards
│   │   └── Contact Form
│   │       ├── Name Input
│   │       ├── Email Input
│   │       ├── Phone Input
│   │       ├── Message Textarea
│   │       └── Submit Button
│   └── Footer
│       ├── Brand Section
│       ├── Quick Links
│       └── Social Links
└── NotFoundPage
```

### Directory Structure

```
frontend/src/
├── components/
│   ├── common/           # Reusable UI components
│   │   ├── Button.jsx    # Magnetic button with variants
│   │   ├── Card.jsx      # Glassmorphism card
│   │   ├── Input.jsx     # Form input with validation
│   │   └── Loader.jsx    # Loading spinner
│   ├── layout/           # Layout components
│   │   ├── Header.jsx    # Sticky nav with mobile menu
│   │   └── Footer.jsx    # Site footer
│   └── sections/         # Page sections
│       ├── HeroSection.jsx
│       ├── ServicesSection.jsx
│       ├── PortfolioSection.jsx
│       └── ContactSection.jsx
├── pages/                # Route pages
│   ├── HomePage.jsx
│   └── NotFoundPage.jsx
├── hooks/                # Custom React hooks
│   └── useScrollAnimation.js
├── services/             # API integration
│   └── contactService.js
├── utils/                # Utilities
│   ├── constants.js      # App constants
│   └── validation.js     # Validation schemas
└── styles/               # Global styles
    └── index.css         # Tailwind + custom styles
```

### State Management

This application uses **local component state** (useState) and **form state** (React Hook Form) instead of global state management. This decision was made because:

1. No data sharing between distant components
2. Simple application complexity
3. Better performance (no unnecessary re-renders)
4. Easier to understand and maintain

### Animation Strategy

**GSAP**: Complex timeline animations
- Used in: Hero text reveals
- Why: Fine control over animation sequences

**Framer Motion**: Declarative animations
- Used in: Scroll animations, hover effects, page transitions
- Why: React-first API, better for component animations

**CSS**: Simple transitions
- Used in: Hover states, button effects
- Why: Best performance for simple effects

---

## Backend Architecture

### Layered Architecture

```
├── Presentation Layer (Routes)
│   └── Define HTTP endpoints and middleware
├── Business Logic Layer (Controllers)
│   └── Handle requests, orchestrate services
├── Service Layer (Services)
│   └── Business logic and external API calls
├── Data Access Layer (Google Sheets)
│   └── Interact with Google Sheets API
└── Cross-Cutting Concerns (Middlewares)
    ├── Error Handling
    ├── Validation
    ├── Rate Limiting
    └── Logging
```

### Request Flow

```
HTTP Request
    ↓
Rate Limiter (5 req/15min)
    ↓
CORS Check
    ↓
Body Parser
    ↓
Route Handler
    ↓
Validation Middleware (Zod)
    ↓
Controller
    ↓
Service (Google Sheets)
    ↓
Response Formatter
    ↓
HTTP Response
```

### Directory Structure

```
backend/src/
├── config/
│   └── googleSheets.js   # Google API configuration
├── controllers/
│   └── contactController.js
├── services/
│   └── sheetsService.js  # Google Sheets operations
├── middlewares/
│   ├── errorHandler.js   # Global error handling
│   ├── validator.js      # Zod validation
│   └── rateLimiter.js    # Rate limiting
├── routes/
│   └── contactRoutes.js  # API routes
├── validators/
│   └── contactValidator.js
├── utils/
│   ├── logger.js         # Logging utility
│   └── responseFormatter.js
├── app.js                # Express app setup
└── server.js             # Server entry point
```

---

## Data Flow

### Contact Form Submission Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Sheets as Google Sheets

    User->>Frontend: Fills form and clicks Submit
    Frontend->>Frontend: Validate with React Hook Form + Zod
    alt Validation fails
        Frontend->>User: Show error messages
    else Validation succeeds
        Frontend->>Backend: POST /api/contact with form data
        Backend->>Backend: Rate limit check
        alt Rate limit exceeded
            Backend->>Frontend: 429 Too Many Requests
            Frontend->>User: Show error toast
        else Rate limit OK
            Backend->>Backend: Validate with Zod
            alt Validation fails
                Backend->>Frontend: 400 Bad Request + errors
                Frontend->>User: Show validation errors
            else Validation succeeds
                Backend->>Sheets: Append row with data
                alt Sheets API fails
                    Sheets->>Backend: Error
                    Backend->>Frontend: 500 Server Error
                    Frontend->>User: Show error toast
                else Sheets API succeeds
                    Sheets->>Backend: Success
                    Backend->>Frontend: 200 OK + timestamp
                    Frontend->>User: Show success toast
                    Frontend->>Frontend: Reset form
                end
            end
        end
    end
```

### Data Schema

**Google Sheets Columns**:

| Column | Type | Source | Example |
|--------|------|--------|---------|
| Timestamp | ISO 8601 | Server-generated | `2025-01-15T10:30:00.000Z` |
| Name | String | User input | `John Doe` |
| Email | String | User input | `john@example.com` |
| Phone | String | User input | `+1 (555) 123-4567` |
| Message | String | User input | `I would like to discuss...` |
| Status | String | Server-set | `New` |

---

## Security Architecture

### Frontend Security

1. **Input Sanitization**: All user inputs sanitized before display
2. **XSS Prevention**: React auto-escapes content
3. **HTTPS Only**: Enforced by Vercel
4. **Environment Variables**: API URL in .env, not in code

### Backend Security

```
Security Layers:
┌─────────────────────────────────────┐
│  1. HTTPS/TLS (Render.com)          │
├─────────────────────────────────────┤
│  2. Helmet.js Security Headers      │
├─────────────────────────────────────┤
│  3. CORS (Allow frontend only)      │
├─────────────────────────────────────┤
│  4. Rate Limiting (5 req/15min)     │
├─────────────────────────────────────┤
│  5. Input Validation (Zod)          │
├─────────────────────────────────────┤
│  6. Error Sanitization (Production) │
└─────────────────────────────────────┘
```

**Security Headers (Helmet.js)**:
- `X-Frame-Options`: Prevent clickjacking
- `X-Content-Type-Options`: Prevent MIME sniffing
- `Strict-Transport-Security`: Force HTTPS
- `X-XSS-Protection`: Enable XSS filter

**Rate Limiting Strategy**:
- Contact form: 5 requests / 15 minutes per IP
- General API: 100 requests / 15 minutes per IP
- Prevents spam and DDoS attacks

### Authentication

**Current**: No authentication required (public contact form)

**Future**: If admin panel is added:
- JWT-based authentication
- Secure HTTP-only cookies
- Role-based access control

---

## Design Patterns

### Frontend Patterns

**1. Compound Components**
```javascript
<Card hoverable glowOnHover>
  <CardContent />
</Card>
```

**2. Custom Hooks**
```javascript
const [ref, isInView] = useScrollAnimation();
```

**3. Render Props** (Framer Motion)
```javascript
<motion.div
  animate={isInView ? 'visible' : 'hidden'}
  variants={ANIMATION_VARIANTS.fadeIn}
/>
```

### Backend Patterns

**1. Middleware Pattern**
```javascript
router.post('/', rateLimiter, validator, controller.submit);
```

**2. Singleton Pattern**
```javascript
class Logger { ... }
module.exports = new Logger();
```

**3. Factory Pattern** (Response formatting)
```javascript
successResponse(message, data)
errorResponse(message, errors)
```

---

## Performance Considerations

### Frontend Optimizations

1. **Code Splitting**: Vendor and animation chunks separated
2. **Lazy Loading**: Portfolio images loaded on-demand
3. **Tree Shaking**: Unused Tailwind styles removed
4. **Minification**: Production build minified
5. **Gzip Compression**: Automatic via Vercel
6. **Image Fallbacks**: SVG placeholders for missing images

### Backend Optimizations

1. **Connection Pooling**: Google Sheets client reused
2. **Error Handling**: No stack traces in production
3. **Logging**: Structured logging for debugging
4. **Async/Await**: Non-blocking I/O operations

### Lighthouse Scores (Target)

| Metric | Target | Current |
|--------|--------|---------|
| Performance | 90+ | ✅ |
| Accessibility | 90+ | ✅ |
| Best Practices | 90+ | ✅ |
| SEO | 90+ | ✅ |

---

## Scalability Considerations

### Current Architecture

**Scale**: 100-1,000 visitors/month  
**Suitable for**: Personal portfolio, small business

### Future Scaling

If traffic grows:

**Frontend**:
- Already on CDN (Vercel)
- Unlimited bandwidth on free tier
- Auto-scales

**Backend**:
- Upgrade Render plan ($7/month for always-on)
- Add Redis for caching
- Implement database connection pooling

**Database**:
- Google Sheets limit: 60 requests/minute
- For high volume, migrate to:
  - PostgreSQL (Render managed DB)
  - MongoDB Atlas (free tier: 512MB)
  - Supabase (PostgreSQL + real-time)

---

## Monitoring & Observability

### Current

**Frontend**:
- Browser console logs
- Vercel Analytics (optional)

**Backend**:
- Winston logger to console
- Render logs dashboard

### Future

For production use, consider:
- **Sentry**: Error tracking
- **LogRocket**: Session replay
- **Google Analytics**: User behavior
- **Uptime Robot**: Ping monitoring

---

## Deployment Architecture

```
┌────────────────────┐
│   GitHub Repo      │
│   (Source Code)    │
└─────┬─────────┬────┘
      │         │
      │         │
  ┌───▼───┐ ┌──▼────┐
  │Vercel │ │Render │
  │  CI   │ │  CI   │
  └───┬───┘ └──┬────┘
      │         │
  ┌───▼───┐ ┌──▼────┐
  │ Build │ │ Build │
  │  FE   │ │  BE   │
  └───┬───┘ └──┬────┘
      │         │
  ┌───▼───┐ ┌──▼────┐
  │Deploy │ │Deploy │
  │to CDN │ │to VM  │
  └───────┘ └───────┘
```

**CI/CD Flow**:
1. Push to `main` branch
2. GitHub webhook triggers Vercel & Render
3. Both platforms build and deploy automatically
4. Health checks verify deployment
5. Live in 2-3 minutes

---

## Technology Decisions

### Why React?

- ✅ Component reusability
- ✅ Rich ecosystem (Framer Motion, GSAP)
- ✅ Fast with Vite
- ✅ Easy state management for simple apps

### Why Vite?

- ✅ Lightning-fast HMR
- ✅ Optimized production builds
- ✅ Native ESM support
- ✅ Out-of-the-box support for React

### Why Tailwind CSS?

- ✅ Rapid prototyping
- ✅ Consistent design system
- ✅ Purged CSS (small bundle)
- ✅ Excellent dark mode support

### Why Google Sheets?

- ✅ Free forever
- ✅ No database setup
- ✅ Easy to view/manage data
- ✅ Suitable for low-volume contact forms
- ❌ Not suitable for high traffic
- ❌ Limited querying capabilities

### Why Vercel & Render?

- ✅ Both have generous free tiers
- ✅ Automatic deployments from GitHub
- ✅ Built-in SSL certificates
- ✅ Good performance globally
- ❌ Render free tier has cold starts

---

## Future Enhancements

### Short Term

- [ ] Add Google Analytics
- [ ] Implement email notifications on form submission
- [ ] Add reCAPTCHA to prevent spam
- [ ] Create admin dashboard to view submissions

### Long Term

- [ ] Migrate to PostgreSQL for better scaling
- [ ] Add blog functionality
- [ ] Implement CMS for content management
- [ ] Add authentication for admin features
- [ ] Real-time form submission notifications

---

## Contributing

When modifying the architecture:

1. Update this document
2. Ensure backward compatibility
3. Run all tests
4. Update relevant docs (API.md, SETUP.md)

---

For questions about the architecture, contact: hello@webcraft.studio

