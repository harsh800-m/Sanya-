# ⚡ Quick Start Guide

Get the Sanya Birthday App running in 5 minutes!

## Prerequisites

- Node.js 18+ ([Download](https://nodejs.org/))
- Docker Desktop ([Download](https://www.docker.com/products/docker-desktop/))
- Git ([Download](https://git-scm.com/))

## Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd sanya-pookie-birthday-app

# 2. Copy environment file
cp .env.example .env

# 3. Run setup script
chmod +x scripts/*.sh
./scripts/setup.sh

# 4. Start Docker services
docker-compose up -d

# Wait 10 seconds for services to start...

# 5. Set up database
cd backend
npx prisma migrate dev --name init
npx prisma db seed
cd ..

# 6. Start development servers
cd frontend && npm run dev &
cd backend && npm run start:dev &
```

## Access the App

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **Admin Dashboard**: http://localhost:3000/admin
  - Email: `admin@example.com`
  - Password: `admin123`
- **MinIO Console**: http://localhost:9001
  - Username: `minioadmin`
  - Password: `minioadmin`

## Add Your Video

Place your birthday video at:
```
frontend/public/media/video.mp4
```

Or upload via Admin Dashboard → Media Manager (when implemented).

## Project Structure

```
.
├── frontend/          # Next.js app (http://localhost:3000)
├── backend/           # NestJS API (http://localhost:4000)
├── config/            # Site configuration (edit site.json)
└── scripts/           # Utility scripts
```

## Common Commands

```bash
# Start everything with Docker
docker-compose up -d

# Stop everything
docker-compose down

# View logs
docker-compose logs -f

# Frontend only
cd frontend && npm run dev

# Backend only
cd backend && npm run start:dev

# Run tests
cd frontend && npm test
cd backend && npm test

# Build for production
npm run build  # (from root)
```

## Customization

### Change Site Content

Edit `config/site.json`:
```json
{
  "hero": {
    "headline": "Your Custom Headline",
    "subheadline": "Your custom text"
  },
  "petals": {
    "messages": ["Message 1", "Message 2", ...]
  }
}
```

### Change Colors

Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  sunflower: '#FFF1C6',  // Your color
  blush: '#FFDDE6',      // Your color
  mint: '#CFF7E6',       // Your color
}
```

### Add Photos

Place images in `frontend/public/media/`:
- `sanya-polaroid.jpg` - Main hero image
- `moment-1.jpg`, `moment-2.jpg`, etc. - Gallery photos
- `og-image.jpg` - Social sharing preview (1200x630px)

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or change port in .env
NEXT_PUBLIC_SITE_URL=http://localhost:3001
```

### Database Connection Error

```bash
# Restart PostgreSQL
docker-compose restart postgres

# Check status
docker-compose ps
```

### Frontend Won't Start

```bash
cd frontend
rm -rf .next node_modules
npm install
npm run dev
```

### Backend Won't Start

```bash
cd backend
rm -rf dist node_modules
npm install
npx prisma generate
npm run start:dev
```

## Next Steps

1. ✅ App is running
2. 📹 Add your video to `frontend/public/media/video.mp4`
3. 📸 Add photos to `frontend/public/media/`
4. ✏️ Edit content in `config/site.json`
5. 🎨 Customize colors in `frontend/tailwind.config.js`
6. 🧪 Run tests: `npm test`
7. 🚀 Deploy: See [DEPLOYMENT.md](./DEPLOYMENT.md)

## Getting Help

- 📖 Full docs: [README.md](./README.md)
- 🚀 Deployment: [DEPLOYMENT.md](./DEPLOYMENT.md)
- ✅ Testing: [ACCEPTANCE_CHECKLIST.md](./ACCEPTANCE_CHECKLIST.md)
- 🤝 Contributing: [CONTRIBUTING.md](./CONTRIBUTING.md)

## Quick Deploy to Production

```bash
# Deploy frontend to Vercel
cd frontend
npx vercel --prod

# Deploy backend to Render
# (Use Render Dashboard - see DEPLOYMENT.md)

# Or use Docker
docker-compose -f docker-compose.prod.yml up -d
```

---

**Made with 💛 for Sanya's Birthday**

🌻 Enjoy building your pookie birthday experience!
