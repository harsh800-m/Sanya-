# 🌻 Sanya — Pookie Birthday Experience

A production-grade, multi-page birthday surprise web application with an ultra-cute "pookie" aesthetic. Built with Next.js, NestJS, and PostgreSQL.

## ✨ Features

- **Multi-page experience**: Hero, Wishes, Gallery, Interactive Sunflower Petals, Video Landing, Share
- **Admin Dashboard**: Manage content, upload media, and publish changes
- **Pookie Design**: Pastel colors, hand-drawn accents, bouncy animations, and Instagram-reel friendly
- **Video Support**: Desktop inline player + mobile "open on laptop" banner
- **Production-ready**: Tests, CI/CD, Docker, security best practices
- **Accessible**: WCAG AA compliant, keyboard navigation, reduced motion support

## 🎨 Design Language

- **Colors**: Soft pastel sunflower yellow (#FFF1C6), blush pink (#FFDDE6), mint leaf (#CFF7E6)
- **Fonts**: Quicksand (UI), Dancing Script (headings)
- **Style**: Rounded corners, pill buttons, polaroid frames, hand-drawn stickers
- **Animations**: Framer Motion for key sequences, respects `prefers-reduced-motion`

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Docker & Docker Compose
- Git

### Local Development

1. **Clone and install**:
   ```bash
   git clone <repo-url>
   cd sanya-pookie-birthday-app
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env with your local values
   ```

3. **Start with Docker Compose**:
   ```bash
   docker-compose up -d
   ```

   This starts:
   - Frontend (Next.js) on http://localhost:3000
   - Backend (NestJS) on http://localhost:4000
   - PostgreSQL on port 5432
   - MinIO (S3-compatible) on http://localhost:9000

4. **Run database migrations**:
   ```bash
   cd backend
   npx prisma migrate dev
   npx prisma db seed
   ```

5. **Access the application**:
   - Public site: http://localhost:3000
   - Admin dashboard: http://localhost:3000/admin (default: admin@example.com / admin123)
   - MinIO console: http://localhost:9001 (minioadmin / minioadmin)

### Development without Docker

**Frontend**:
```bash
cd frontend
npm install
npm run dev
```

**Backend**:
```bash
cd backend
npm install
npm run start:dev
```

## 📹 Adding the Final Video

### Option 1: Direct File Placement (Simplest)
Place your final MP4 video file at:
```
frontend/public/media/video.mp4
```

### Option 2: Upload via Admin Dashboard
1. Log in to the admin dashboard at http://localhost:3000/admin
2. Navigate to "Media Manager"
3. Upload your MP4 video (max 200MB)
4. The video will be stored in S3/MinIO and served with signed URLs
5. Click "Publish" to make it live

The video page automatically:
- Shows inline player on desktop/laptop (>900px width)
- Shows "Best viewed on laptop" banner on mobile with download option
- Provides fallback for unsupported formats

## 🧪 Testing

```bash
# Run all tests
npm test

# Unit tests
npm run test:unit

# E2E tests
npm run test:e2e

# Coverage
npm run test:coverage
```

## 🔧 Build & Deploy

### Build for Production

```bash
# Build frontend
cd frontend
npm run build

# Build backend
cd backend
npm run build
```

### Deploy to Vercel (Frontend)

1. **Using Vercel CLI**:
   ```bash
   cd frontend
   vercel --prod
   ```

2. **Using GitHub Integration**:
   - Connect your repo to Vercel
   - Set environment variables in Vercel dashboard
   - Deploy automatically on push to main

### Deploy Backend (Render/Railway/Fly.io)

**Render**:
1. Create new Web Service
2. Connect your repo
3. Set build command: `cd backend && npm install && npm run build`
4. Set start command: `cd backend && npm run start:prod`
5. Add environment variables from `.env.example`

**Railway**:
```bash
railway login
railway init
railway up
```

### Database & Storage (Production)

**PostgreSQL**:
- Use managed service: Supabase, Neon, Render PostgreSQL
- Update `DATABASE_URL` in environment variables

**S3 Storage**:
- Use AWS S3, DigitalOcean Spaces, or Cloudflare R2
- Update S3 credentials in backend environment

## 📦 Project Structure

```
.
├── frontend/              # Next.js application
│   ├── app/              # App router pages
│   │   ├── page.tsx      # Hero/Home
│   │   ├── wishes/       # Birthday wishes
│   │   ├── moments/      # Photo gallery
│   │   ├── petals/       # Interactive sunflower
│   │   ├── video/        # Video landing page
│   │   ├── share/        # Share page
│   │   └── admin/        # Admin dashboard
│   ├── components/       # React components
│   ├── lib/              # Utils & helpers
│   ├── styles/           # Global styles
│   └── public/           # Static assets
│       ├── media/        # Video & images
│       └── stickers/     # SVG stickers
├── backend/              # NestJS API
│   ├── src/
│   │   ├── auth/         # Authentication
│   │   ├── media/        # Media upload/management
│   │   ├── content/      # Content management
│   │   └── prisma/       # Prisma client
│   └── prisma/           # Database schema
├── config/               # Shared configuration
│   └── site.json         # Editable site content
├── scripts/              # Utility scripts
├── .github/workflows/    # CI/CD pipelines
└── docker-compose.yml    # Local development stack
```

## 🎯 Acceptance Checklist

- [ ] App runs locally via `docker-compose up`
- [ ] All pages render correctly (home, wishes, moments, petals, video, share)
- [ ] Admin can log in and access dashboard
- [ ] Media upload works (images and video)
- [ ] Video page shows laptop instruction on mobile
- [ ] Video plays inline on desktop
- [ ] Sunflower petal interactions work with keyboard
- [ ] Gallery lightbox works with swipe on mobile
- [ ] All tests pass (`npm test`)
- [ ] Linting and type checking pass
- [ ] CI/CD pipeline runs successfully
- [ ] README instructions are clear and complete
- [ ] Motion respects `prefers-reduced-motion`
- [ ] WCAG AA accessibility standards met

## 🔐 Security

- No third-party trackers by default
- Input validation and sanitization
- File upload size limits (200MB default)
- JWT token authentication for admin
- Signed URLs for media access
- Environment variables for secrets
- CORS configuration
- Rate limiting on API endpoints

## 🎨 Customization

Edit `/config/site.json` to change:
- Recipient name
- Page headlines and copy
- Petal messages
- Media paths
- Color overrides

Replace stickers in `/frontend/public/stickers/` with custom SVGs.

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari (iOS 14+)
- Chrome Mobile (Android)

## 🤝 Contributing

This is a personal birthday project, but improvements are welcome!

1. Create a feature branch
2. Make your changes with tests
3. Run linting and tests
4. Submit a pull request

## 📄 License

MIT License - This is a personal project built with love.

## 🌻 Credits

Created with pookie energy for Sanya's birthday. Sunflowers, silly moments, and lots of love.

---

**Made with 💛 using Next.js, NestJS, and way too much pastel color theory**
