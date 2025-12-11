# 🚀 Deployment Guide

Complete guide for deploying the Sanya Birthday App to production.

## Table of Contents

- [Quick Deploy](#quick-deploy)
- [Deploy Frontend (Vercel)](#deploy-frontend-vercel)
- [Deploy Backend (Render)](#deploy-backend-render)
- [Database Setup](#database-setup)
- [S3 Storage Setup](#s3-storage-setup)
- [Environment Variables](#environment-variables)
- [Custom Domain](#custom-domain)
- [Monitoring](#monitoring)

## Quick Deploy

### Prerequisites

- GitHub account
- Vercel account (free tier works)
- Render/Railway account (or any Node.js hosting)
- PostgreSQL database (Supabase/Neon/Render free tier)
- S3-compatible storage (AWS S3/DigitalOcean Spaces/Cloudflare R2)

## Deploy Frontend (Vercel)

### Option 1: Vercel Dashboard

1. **Connect Repository**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Select the `frontend` directory as root

2. **Configure Build Settings**
   ```
   Framework Preset: Next.js
   Root Directory: frontend
   Build Command: npm run build
   Output Directory: .next
   Install Command: npm install
   ```

3. **Set Environment Variables**
   ```
   NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
   NEXT_PUBLIC_SITE_URL=https://your-site.vercel.app
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Visit your live site!

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy from frontend directory
cd frontend
vercel --prod

# Follow prompts to configure
```

## Deploy Backend (Render)

### Using Render

1. **Create Web Service**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repo
   - Configure:
     ```
     Name: sanya-birthday-backend
     Root Directory: backend
     Environment: Node
     Build Command: npm install && npx prisma generate && npm run build
     Start Command: npm run start:prod
     ```

2. **Set Environment Variables**
   ```
   DATABASE_URL=<your-postgres-url>
   JWT_SECRET=<generate-random-string>
   S3_ENDPOINT=<your-s3-endpoint>
   S3_ACCESS_KEY=<your-s3-key>
   S3_SECRET_KEY=<your-s3-secret>
   S3_BUCKET=sanya-birthday-media
   FRONTEND_URL=https://your-site.vercel.app
   ```

3. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment
   - Copy the service URL for frontend config

### Using Railway

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Link project
cd backend
railway init

# Set environment variables
railway variables set DATABASE_URL=<url>
railway variables set JWT_SECRET=<secret>

# Deploy
railway up
```

## Database Setup

### Option 1: Supabase (Recommended)

1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Copy connection string from Settings → Database
4. Format: `postgresql://postgres:[password]@[host]:5432/postgres`
5. Add to backend environment as `DATABASE_URL`

### Option 2: Neon

1. Go to [neon.tech](https://neon.tech)
2. Create new project
3. Copy connection string
4. Add to backend environment

### Option 3: Render PostgreSQL

1. Create PostgreSQL instance on Render
2. Copy internal connection string
3. Use in your backend service

### Run Migrations

After deploying backend:

```bash
# Option 1: Via Railway/Render shell
railway run npx prisma migrate deploy
railway run npx prisma db seed

# Option 2: Locally with production DATABASE_URL
DATABASE_URL=<prod-url> npx prisma migrate deploy
DATABASE_URL=<prod-url> npx prisma db seed
```

## S3 Storage Setup

### Option 1: AWS S3

1. Create S3 bucket in AWS Console
2. Configure CORS:
   ```json
   [
     {
       "AllowedOrigins": ["https://your-site.vercel.app"],
       "AllowedMethods": ["GET", "PUT", "POST", "DELETE"],
       "AllowedHeaders": ["*"]
     }
   ]
   ```
3. Create IAM user with S3 access
4. Save access key and secret

### Option 2: DigitalOcean Spaces

1. Create Space in DO Console
2. Generate API keys
3. Endpoint: `https://<region>.digitaloceanspaces.com`

### Option 3: Cloudflare R2

1. Create R2 bucket
2. Generate API tokens
3. Endpoint: `https://<account-id>.r2.cloudflarestorage.com`

## Environment Variables

### Frontend (.env)

```env
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
NEXT_PUBLIC_SITE_URL=https://your-site.vercel.app
```

### Backend (.env)

```env
DATABASE_URL=postgresql://user:pass@host:5432/db
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRY=7d

S3_ENDPOINT=https://s3.amazonaws.com
S3_ACCESS_KEY=your-access-key
S3_SECRET_KEY=your-secret-key
S3_BUCKET=sanya-birthday-media
S3_REGION=us-east-1
S3_USE_SSL=true

FRONTEND_URL=https://your-site.vercel.app
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=secure-admin-password

NODE_ENV=production
API_PORT=4000
```

## Custom Domain

### Vercel

1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS with provided records

### Render

1. Go to Service Settings → Custom Domain
2. Add domain
3. Update DNS CNAME to point to Render

## Monitoring

### Vercel Analytics

Enable in Project Settings → Analytics (free for hobby tier)

### Backend Monitoring

Add services like:
- **Sentry** for error tracking
- **LogRocket** for session replay
- **Uptime Robot** for availability monitoring

## Post-Deployment Checklist

- [ ] Frontend deploys successfully
- [ ] Backend API is accessible
- [ ] Database migrations ran
- [ ] Admin user seeded (check with login)
- [ ] S3 bucket created and accessible
- [ ] Video upload works
- [ ] All pages load correctly
- [ ] Mobile responsive
- [ ] SSL/HTTPS enabled
- [ ] Custom domain configured (optional)
- [ ] Environment variables set correctly
- [ ] CORS configured properly

## Troubleshooting

### Frontend Build Fails

- Check `NEXT_PUBLIC_*` env vars are set
- Verify Node.js version (18+)
- Check build logs for specific errors

### Backend Deployment Fails

- Verify `DATABASE_URL` format
- Check Prisma generation succeeded
- Ensure all dependencies installed

### Database Connection Errors

- Verify connection string format
- Check firewall/IP whitelist
- Test connection locally first

### File Upload Not Working

- Check S3 credentials
- Verify bucket permissions
- Test S3 connection separately

## Scaling Considerations

### Frontend
- Vercel auto-scales
- Add caching headers for static assets
- Use CDN for media

### Backend
- Add Redis for caching
- Enable connection pooling
- Use queue for video processing

### Database
- Enable connection pooling
- Add read replicas for high traffic
- Regular backups

## Cost Estimate (Monthly)

- **Vercel**: Free (hobby) or $20 (Pro)
- **Render**: Free (hobby) or $7+ (Starter)
- **Supabase DB**: Free (500MB) or $25+ (Pro)
- **AWS S3**: ~$0.023/GB storage + transfer
- **Total**: $0-50/month depending on tier

## Support

For issues, check:
1. Service status pages
2. Build logs
3. Application logs
4. This documentation

---

**Need help?** Check the main README.md or create an issue in the repository.
