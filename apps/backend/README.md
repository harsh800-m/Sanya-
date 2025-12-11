# Wishes Backend API

A NestJS-based backend API for the Wishes platform, featuring JWT authentication, PostgreSQL/Prisma integration, and AWS S3/MinIO media management.

## Features

- **Authentication**: JWT-based authentication with admin user management
- **Wishes Management**: Create, read, update, and delete wishes
- **Petal Messages**: Track donations and messages for wishes
- **Gallery**: Manage and display gallery images
- **Media Management**: Handle file uploads with S3/MinIO support
- **Content Configuration**: Manage site copy and hero content
- **Database**: PostgreSQL with Prisma ORM

## Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- PostgreSQL >= 12
- Optional: MinIO or AWS S3 for media storage

## Installation

```bash
# Install dependencies
pnpm install

# Copy environment file
cp .env.example .env

# Configure database connection in .env
DATABASE_URL="postgresql://user:password@localhost:5432/wishes"
```

## Database Setup

```bash
# Run migrations
pnpm db:migrate

# Seed sample data
pnpm db:seed

# Open Prisma Studio
pnpm db:studio
```

## Development

```bash
# Start dev server with hot reload
pnpm start:dev

# Run tests
pnpm test

# Run tests with coverage
pnpm test:cov

# Run tests in watch mode
pnpm test:watch
```

## Building and Production

```bash
# Build the application
pnpm build

# Start production server
pnpm start:prod
```

## API Endpoints

### Authentication
- `POST /auth/login` - Login with credentials
- `GET /auth/me` - Get current user (requires JWT)

### Wishes
- `GET /wishes` - List all wishes (public)
- `POST /wishes` - Create wish (admin only)
- `GET /wishes/:id` - Get wish details (public)
- `PATCH /wishes/:id` - Update wish (admin only)
- `DELETE /wishes/:id` - Delete wish (admin only)

### Petals (Donations/Messages)
- `POST /petals` - Create petal message (public)
- `GET /petals/wish/:wishId` - Get messages for wish (public)
- `GET /petals/wish/:wishId/stats` - Get stats for wish (public)
- `GET /petals/:id` - Get petal message details (public)
- `DELETE /petals/:id` - Delete petal message (admin only)

### Gallery
- `GET /gallery` - List published gallery images (public)
- `GET /gallery/admin/all` - List all gallery images (admin only)
- `POST /gallery` - Create gallery image (admin only)
- `GET /gallery/:id` - Get gallery image details (public)
- `PATCH /gallery/:id` - Update gallery image (admin only)
- `DELETE /gallery/:id` - Delete gallery image (admin only)
- `PATCH /gallery/admin/reorder` - Reorder gallery images (admin only)

### Media
- `POST /media/upload` - Upload media file (admin only)
- `GET /media/signed-url/:id` - Get signed URL for media (public)
- `DELETE /media/:id` - Delete media file (admin only)

### Content Configuration
- `GET /content-config` - Get all configs (public)
- `GET /content-config/hero` - Get hero content (public)
- `GET /content-config/site-copy` - Get site copy (public)
- `GET /content-config/by-key/:key` - Get config by key (public)
- `GET /content-config/:id` - Get config by ID (public)
- `POST /content-config` - Create config (admin only)
- `PATCH /content-config/:id` - Update config (admin only)
- `DELETE /content-config/:id` - Delete config (admin only)

## Environment Variables

```env
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/wishes"

# JWT
JWT_SECRET="your-secret-key"
JWT_EXPIRATION="24h"

# Media Storage
STORAGE_TYPE="minio"  # or "s3"

# MinIO Configuration
MINIO_ENDPOINT="localhost"
MINIO_PORT=9000
MINIO_ACCESS_KEY="minioadmin"
MINIO_SECRET_KEY="minioadmin"
MINIO_BUCKET="wishes-media"
MINIO_USE_SSL=false

# AWS S3 Configuration (if using S3)
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID=""
AWS_SECRET_ACCESS_KEY=""
AWS_S3_BUCKET="wishes-media"

# Application
NODE_ENV="development"
APP_PORT=3000
```

## Testing

The project includes comprehensive unit tests for all core services:

- Auth Service
- Wishes Service
- Petals Service
- Gallery Service
- Media Service
- Content Config Service

Run tests with:
```bash
pnpm test
```

## Project Structure

```
src/
├── auth/              # Authentication module
├── wishes/            # Wishes management
├── petals/            # Petal messages (donations)
├── gallery/           # Gallery management
├── media/             # Media management
├── content-config/    # Content configuration
├── prisma/            # Prisma service
└── main.ts            # Application entry point

prisma/
├── schema.prisma      # Database schema
├── migrations/        # Database migrations
└── seed.ts           # Seed script

test/
└── jest-e2e.json     # E2E test configuration
```

## License

UNLICENSED
