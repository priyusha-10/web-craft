# Premium Portfolio Website

A stunning, production-ready portfolio website for web development businesses with an integrated contact form that automatically saves submissions to Google Sheets. Built with modern web technologies and deployed on free hosting platforms.

![Portfolio Website](https://img.shields.io/badge/Status-Production-success)
![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-20+-green)
![License](https://img.shields.io/badge/License-ISC-yellow)

## 🌟 Features

- **Premium UI/UX**: Dark theme with vibrant gradients and glassmorphism effects
- **Advanced Animations**: GSAP text reveals, Framer Motion scroll animations, magnetic buttons
- **Contact Form**: Real-time validation with automatic Google Sheets integration
- **Fully Responsive**: Works perfectly from mobile (320px) to desktop (2560px)
- **SEO Optimized**: Comprehensive meta tags and semantic HTML
- **High Performance**: Optimized build with code splitting
- **Secure Backend**: Rate limiting, CORS, Helmet.js security headers
- **Type-Safe**: Zod validation on both frontend and backend

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with custom theme
- **Animations**: Framer Motion & GSAP
- **Form Handling**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

### Backend
- **Runtime**: Node.js 20+
- **Framework**: Express.js
- **Database**: Google Sheets API v4
- **Validation**: Zod
- **Security**: express-rate-limit, Helmet, CORS
- **Environment**: dotenv

### Testing
- **Frontend**: Vitest + Testing Library
- **Backend**: Jest + Supertest

## 📁 Project Structure

```
premium-portfolio-website/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API services
│   │   ├── utils/          # Utility functions
│   │   └── styles/         # Global styles
│   └── tests/              # Frontend tests
├── backend/                 # Node.js backend API
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Route controllers
│   │   ├── services/       # Business logic
│   │   ├── middlewares/    # Express middlewares
│   │   ├── routes/         # API routes
│   │   └── validators/     # Zod schemas
│   └── tests/              # Backend tests
├── docs/                    # Documentation
└── .github/workflows/       # CI/CD pipelines
```

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ installed
- Google Cloud Project with Sheets API enabled
- Google Service Account credentials

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd premium-portfolio-website
```

2. **Setup Backend**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your Google Sheets credentials
npm run dev
```

3. **Setup Frontend**
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with your backend URL
npm run dev
```

4. **Access the application**
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 📚 Documentation

- [Setup Guide](docs/SETUP.md) - Detailed local development setup
- [API Documentation](docs/API.md) - API endpoints and examples
- [Deployment Guide](docs/DEPLOYMENT.md) - Deploy to production
- [Architecture](docs/ARCHITECTURE.md) - System architecture overview

## 🔑 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
GOOGLE_SHEETS_ID=your_sheet_id
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-email@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----..."
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000
```

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm test                 # Run tests
npm run test:coverage    # Run with coverage
```

### Backend Tests
```bash
cd backend
npm test                 # Run tests with coverage
npm run test:watch      # Watch mode
```

## 🚢 Deployment

### Frontend (Vercel)
1. Connect repository to Vercel
2. Set `VITE_API_URL` environment variable
3. Deploy automatically on push to main

### Backend (Render.com)
1. Create new Web Service on Render
2. Set environment variables
3. Deploy from GitHub repository

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed instructions.

## 📊 Performance

- Lighthouse Score: 95+ across all metrics
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.0s
- Cumulative Layout Shift: < 0.1

## 🔒 Security Features

- Rate limiting on contact form (5 requests/15 minutes)
- CORS protection
- Helmet.js security headers
- Input sanitization
- Zod validation on both client and server
- Environment variable protection

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**WebCraft Studio**
- Website: [webcraft.studio](https://webcraft.studio)
- Email: hello@webcraft.studio

## 🙏 Acknowledgments

- Design inspiration from modern portfolio websites
- Icons by Lucide
- Animations powered by Framer Motion and GSAP
- Hosting by Vercel and Render

---

Made with ❤️ by WebCraft Studio
