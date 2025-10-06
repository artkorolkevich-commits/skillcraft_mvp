#!/bin/bash

# SkillCraft Startup Script
# This script starts the entire SkillCraft application

echo "🎮 Starting SkillCraft - Gamified Skill Development Platform"
echo "=================================================="

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker and try again."
    exit 1
fi

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ docker-compose is not installed. Please install docker-compose and try again."
    exit 1
fi

echo "🐳 Starting Docker containers..."
docker-compose up -d --build

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 15

# Initialize database with sample data
echo "📊 Initializing database with sample data..."
docker-compose exec -T backend python init_db.py

echo ""
echo "🎉 SkillCraft is now running!"
echo "=================================================="
echo "🌐 Frontend:     http://localhost:3000"
echo "🔧 Backend API:  http://localhost:8000"
echo "📚 API Docs:     http://localhost:8000/docs"
echo ""
echo "📝 Sample data has been loaded:"
echo "   • 10 sample skills across 5 categories"
echo "   • 8 sample quests with different difficulties"
echo "   • 5 sample achievements"
echo ""
echo "🔑 Next steps:"
echo "   1. Open http://localhost:3000 in your browser"
echo "   2. Register a new account"
echo "   3. Start adding skills and completing quests!"
echo ""
echo "🛑 To stop the application, run: docker-compose down"
echo "=================================================="
