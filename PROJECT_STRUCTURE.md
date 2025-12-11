# 📂 Project Structure

Complete file structure of the Sanya Birthday Experience application.

```
sanya-pookie-birthday-app/
│
├── 📁 frontend/                      # Next.js Frontend Application
│   ├── 📁 app/                      # Next.js App Router
│   │   ├── layout.tsx              # Root layout with fonts & providers
│   │   ├── page.tsx                # Home/Hero page
│   │   ├── globals.css             # Global styles & utilities
│   │   ├── 📁 wishes/              # Birthday wishes page
│   │   │   └── page.tsx
│   │   ├── 📁 moments/             # Photo gallery page
│   │   │   └── page.tsx
│   │   ├── 📁 petals/              # Interactive sunflower petals
│   │   │   └── page.tsx
│   │   ├── 📁 video/               # Video landing page
│   │   │   └── page.tsx
│   │   ├── 📁 share/               # Social sharing page
│   │   │   └── page.tsx
│   │   └── 📁 admin/               # Admin dashboard
│   │       └── page.tsx
│   │
│   ├── 📁 components/               # Reusable React components
│   │   ├── Sunflower.tsx           # Animated sunflower component
│   │   ├── Polaroid.tsx            # Polaroid photo frame
│   │   ├── SurpriseButton.tsx      # Confetti trigger button
│   │   └── 📁 providers/
│   │       └── MotionProvider.tsx  # Framer Motion wrapper
│   │
│   ├── 📁 lib/                      # Utility functions
│   │   └── utils.ts                # Helper functions (cn, api, etc)
│   │
│   ├── 📁 test/                     # Test files
│   │   ├── setup.ts                # Test setup & mocks
│   │   └── 📁 __tests__/
│   │       ├── Sunflower.test.tsx  # Component tests
│   │       └── WishCard.test.tsx
│   │
│   ├── 📁 e2e/                      # End-to-end tests
│   │   └── birthday-flow.spec.ts   # Playwright E2E tests
│   │
│   ├── 📁 public/                   # Static assets
│   │   ├── 📁 media/               # Images & video
│   │   │   ├── .gitkeep
│   │   │   └── video.mp4           # [Place your video here]
│   │   ├── 📁 stickers/            # SVG decorations
│   │   │   ├── heart.svg
│   │   │   ├── star.svg
│   │   │   └── sunflower-small.svg
│   │   └── README.md
│   │
│   ├── 📁 styles/                   # Style configurations
│   │
│   ├── package.json                # Frontend dependencies
│   ├── tsconfig.json               # TypeScript config
│   ├── next.config.js              # Next.js configuration
│   ├── tailwind.config.js          # Tailwind CSS config (pookie colors!)
│   ├── postcss.config.js           # PostCSS config
│   ├── vitest.config.ts            # Vitest test config
│   ├── playwright.config.ts        # Playwright E2E config
│   ├── .eslintrc.json              # ESLint rules
│   ├── .prettierrc                 # Prettier formatting
│   ├── .env.local.example          # Environment template
│   ├── Dockerfile                  # Production Docker image
│   └── Dockerfile.dev              # Development Docker image
│
├── 📁 backend/                      # NestJS Backend API
│   ├── 📁 src/                      # Source code
│   │   ├── main.ts                 # Application entry point
│   │   ├── app.module.ts           # Root module
│   │   │
│   │   ├── 📁 auth/                # Authentication module
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.service.ts     # JWT auth logic
│   │   │   ├── auth.controller.ts  # Login endpoint
│   │   │   └── 📁 strategies/
│   │   │       └── jwt.strategy.ts # JWT validation
│   │   │
│   │   ├── 📁 media/               # Media management module
│   │   │   ├── media.module.ts
│   │   │   ├── media.service.ts    # Media CRUD
│   │   │   ├── media.controller.ts # Upload endpoints
│   │   │   └── s3.service.ts       # S3/MinIO integration
│   │   │
│   │   ├── 📁 content/             # Content management module
│   │   │   ├── content.module.ts
│   │   │   ├── content.service.ts  # Content CRUD
│   │   │   └── content.controller.ts
│   │   │
│   │   └── 📁 common/              # Shared modules
│   │       └── 📁 prisma/
│   │           ├── prisma.module.ts
│   │           └── prisma.service.ts # Database client
│   │
│   ├── 📁 prisma/                   # Database schema & seeds
│   │   ├── schema.prisma           # Prisma schema definition
│   │   └── seed.ts                 # Database seeding script
│   │
│   ├── package.json                # Backend dependencies
│   ├── tsconfig.json               # TypeScript config
│   ├── nest-cli.json               # NestJS CLI config
│   ├── jest.config.js              # Jest test config
│   ├── .eslintrc.js                # ESLint rules
│   ├── .prettierrc                 # Prettier formatting
│   ├── .env.example                # Environment template
│   └── Dockerfile                  # Production Docker image
│
├── 📁 config/                       # Shared configuration
│   └── site.json                   # Editable site content ⭐
│
├── 📁 scripts/                      # Utility scripts
│   ├── setup.sh                    # Initial setup
│   ├── dev.sh                      # Start dev environment
│   └── build.sh                    # Production build
│
├── 📁 .github/                      # GitHub configuration
│   └── 📁 workflows/
│       └── ci.yml                  # CI/CD pipeline
│
├── 📄 Root Configuration Files
│   ├── package.json                # Root package.json (monorepo)
│   ├── docker-compose.yml          # Local development stack
│   ├── vercel.json                 # Vercel deployment config
│   ├── .dockerignore               # Docker ignore patterns
│   ├── .gitignore                  # Git ignore patterns
│   ├── .env.example                # Environment variables template
│   └── LICENSE                     # MIT License
│
└── 📚 Documentation Files
    ├── README.md                   # Main documentation ⭐
    ├── QUICK_START.md              # 5-minute setup guide ⭐
    ├── DEPLOYMENT.md               # Deployment instructions
    ├── CONTRIBUTING.md             # Contribution guidelines
    ├── ACCEPTANCE_CHECKLIST.md     # QA checklist
    ├── SCREENSHOTS.md              # Visual descriptions
    └── PROJECT_SUMMARY.md          # Project overview
```

## 📊 Statistics

- **Total Files**: ~80+ source files
- **Frontend Components**: 8 pages + 4 components
- **Backend Modules**: 3 (auth, media, content)
- **Tests**: Unit tests + E2E tests
- **Documentation**: 8 comprehensive guides

## 🎯 Key Files to Edit

### For Content Changes
- `config/site.json` - Headlines, messages, colors
- `frontend/tailwind.config.js` - Color palette
- `frontend/public/media/` - Add your images & video

### For Development
- `frontend/app/` - Add/modify pages
- `frontend/components/` - Add/modify components
- `backend/src/` - Add/modify API endpoints
- `backend/prisma/schema.prisma` - Modify database schema

### For Configuration
- `.env.example` - Environment variables
- `docker-compose.yml` - Development services
- `.github/workflows/ci.yml` - CI/CD pipeline
- `vercel.json` - Frontend deployment

## 🔧 Configuration Hierarchy

```
.env.example (template)
    ↓
.env (local, gitignored)
    ↓
docker-compose.yml (development)
    ↓
vercel.json (production frontend)
    ↓
Render/Railway (production backend)
```

## 📦 Dependencies Overview

### Frontend
- **Framework**: Next.js 14, React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Testing**: Vitest, Playwright
- **Icons**: React Icons
- **Effects**: Canvas Confetti

### Backend
- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL + Prisma
- **Auth**: JWT, Passport
- **Storage**: AWS SDK (S3/MinIO)
- **Testing**: Jest

### Development
- **Docker**: PostgreSQL, MinIO
- **Tools**: ESLint, Prettier
- **CI/CD**: GitHub Actions

## 🚀 Build Output

### Development
- `frontend/.next/` - Next.js build cache
- `backend/dist/` - Compiled NestJS code
- `node_modules/` - Dependencies (gitignored)

### Production
- `frontend/.next/` - Optimized Next.js build
- `backend/dist/` - Production-ready API
- Docker images for deployment

## 🎨 Asset Organization

```
frontend/public/
├── media/              # User-provided content
│   ├── video.mp4      # Birthday video
│   ├── *.jpg          # Photos
│   └── og-image.jpg   # Social preview
└── stickers/          # Design assets (SVG)
    ├── heart.svg
    ├── star.svg
    └── sunflower-small.svg
```

## 📝 Notes

- All TypeScript files use strict mode
- ESLint + Prettier enforce code style
- Git ignores: node_modules, .env, build outputs
- Docker Compose includes: postgres, minio, frontend, backend
- Monorepo structure with workspaces
- Production-ready with security best practices

---

**Last Updated**: December 2024  
**Maintained By**: Project Contributors  
**License**: MIT
