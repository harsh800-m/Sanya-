#!/bin/bash

set -e

echo "🌻 Setting up Sanya Birthday App..."

# Check for required tools
command -v node >/dev/null 2>&1 || { echo "Node.js is required but not installed. Aborting." >&2; exit 1; }
command -v docker >/dev/null 2>&1 || { echo "Docker is required but not installed. Aborting." >&2; exit 1; }
command -v docker-compose >/dev/null 2>&1 || { echo "Docker Compose is required but not installed. Aborting." >&2; exit 1; }

# Copy environment file if not exists
if [ ! -f .env ]; then
  echo "📝 Creating .env file from example..."
  cp .env.example .env
  echo "✅ .env file created. Please update with your values."
fi

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env file with your configuration"
echo "2. Run 'docker-compose up -d' to start services"
echo "3. Run 'cd backend && npx prisma migrate dev' to set up database"
echo "4. Run 'cd backend && npx prisma db seed' to seed initial data"
echo "5. Place your video at frontend/public/media/video.mp4"
echo ""
echo "Access the app at http://localhost:3000"
echo "Access admin at http://localhost:3000/admin"
