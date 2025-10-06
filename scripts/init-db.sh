#!/bin/bash

# Script to initialize the database with sample data
# This script should be run after the containers are up

echo "🚀 Initializing SkillCraft database with sample data..."

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
sleep 10

# Run the initialization script
echo "📊 Creating sample data..."
docker-compose exec backend python init_db.py

echo "✅ Database initialization complete!"
echo ""
echo "🎮 SkillCraft is ready to use!"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:8000"
echo "   API Docs: http://localhost:8000/docs"
echo ""
echo "📝 Sample data includes:"
echo "   - 10 sample skills across 5 categories"
echo "   - 8 sample quests with different difficulties"
echo "   - 5 sample achievements"
echo ""
echo "🔑 You can now register a new account and start using SkillCraft!"
