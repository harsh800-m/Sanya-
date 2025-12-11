#!/bin/bash

set -e

echo "🏗️  Building Sanya Birthday App for production..."

# Build frontend
echo "📦 Building frontend..."
cd frontend
npm run build
cd ..

# Build backend
echo "📦 Building backend..."
cd backend
npm run build
cd ..

# Create dist directory
echo "📁 Creating distribution package..."
mkdir -p dist

# Copy built files
cp -r frontend/.next dist/frontend
cp -r frontend/public dist/frontend-public
cp -r backend/dist dist/backend
cp -r backend/prisma dist/prisma

# Copy config files
cp docker-compose.yml dist/
cp .env.example dist/
cp -r config dist/

echo "✅ Build complete!"
echo "📦 Distribution files are in ./dist/"
echo ""
echo "To deploy:"
echo "1. Copy dist/ to your server"
echo "2. Set up environment variables"
echo "3. Run docker-compose up -d"
