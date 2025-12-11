#!/bin/bash

set -e

echo "🚀 Starting development environment..."

# Start Docker services
echo "🐳 Starting Docker services..."
docker-compose up -d postgres minio

# Wait for services
echo "⏳ Waiting for services to be ready..."
sleep 5

# Run migrations
echo "🗄️  Running database migrations..."
cd backend
npx prisma migrate dev --name init
npx prisma db seed
cd ..

# Start backend in background
echo "🔧 Starting backend..."
cd backend
npm run start:dev &
BACKEND_PID=$!
cd ..

# Start frontend
echo "🎨 Starting frontend..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "✅ Development environment is running!"
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:4000"
echo "MinIO Console: http://localhost:9001"
echo ""
echo "Press Ctrl+C to stop all services"

# Trap Ctrl+C to cleanup
trap "kill $BACKEND_PID $FRONTEND_PID; docker-compose down; exit" INT

# Wait
wait
