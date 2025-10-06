#!/usr/bin/env python3
"""
Script to initialize the database with sample data
"""

from sqlalchemy.orm import sessionmaker
from database import engine, Base
from models import User, Skill, Quest, Achievement
from auth import get_password_hash
import json

# Create tables
Base.metadata.create_all(bind=engine)

# Create session
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
db = SessionLocal()

def create_sample_data():
    """Create sample data for the application"""
    
    # Create sample skills
    skills_data = [
        {
            "name": "Python Programming",
            "category": "technical",
            "description": "Object-oriented programming language for web development, data science, and automation",
            "parent_skills": "[]",
            "required_level": 1
        },
        {
            "name": "JavaScript",
            "category": "technical",
            "description": "Programming language for web development and interactive user interfaces",
            "parent_skills": "[]",
            "required_level": 1
        },
        {
            "name": "React",
            "category": "technical",
            "description": "JavaScript library for building user interfaces",
            "parent_skills": "[2]",  # Requires JavaScript
            "required_level": 2
        },
        {
            "name": "Project Management",
            "category": "management",
            "description": "Planning, executing, and closing projects effectively",
            "parent_skills": "[]",
            "required_level": 1
        },
        {
            "name": "Team Leadership",
            "category": "management",
            "description": "Leading and motivating teams to achieve common goals",
            "parent_skills": "[4]",  # Requires Project Management
            "required_level": 3
        },
        {
            "name": "English",
            "category": "language",
            "description": "International language for business and communication",
            "parent_skills": "[]",
            "required_level": 1
        },
        {
            "name": "Spanish",
            "category": "language",
            "description": "Second most spoken language in the world",
            "parent_skills": "[]",
            "required_level": 1
        },
        {
            "name": "UI/UX Design",
            "category": "creative",
            "description": "Creating user-friendly and visually appealing interfaces",
            "parent_skills": "[]",
            "required_level": 1
        },
        {
            "name": "Digital Marketing",
            "category": "creative",
            "description": "Marketing products and services through digital channels",
            "parent_skills": "[]",
            "required_level": 1
        },
        {
            "name": "Running",
            "category": "sports",
            "description": "Endurance sport for physical fitness and mental health",
            "parent_skills": "[]",
            "required_level": 1
        }
    ]

    print("Creating sample skills...")
    for skill_data in skills_data:
        skill = Skill(**skill_data)
        db.add(skill)
    
    db.commit()
    print(f"Created {len(skills_data)} skills")

    # Create sample quests
    quests_data = [
        {
            "title": "Complete Python Basics Course",
            "description": "Finish an online Python programming course covering variables, functions, and basic data structures",
            "skill_id": 1,  # Python Programming
            "xp_reward": 100,
            "difficulty": "easy"
        },
        {
            "title": "Build a Todo App with React",
            "description": "Create a simple todo application using React with add, edit, and delete functionality",
            "skill_id": 3,  # React
            "xp_reward": 150,
            "difficulty": "medium"
        },
        {
            "title": "Lead a Team Meeting",
            "description": "Organize and lead a team meeting to discuss project progress and next steps",
            "skill_id": 5,  # Team Leadership
            "xp_reward": 75,
            "difficulty": "medium"
        },
        {
            "title": "Read a Technical Book",
            "description": "Read and summarize a technical book related to your field of expertise",
            "skill_id": None,
            "xp_reward": 50,
            "difficulty": "easy"
        },
        {
            "title": "Design a Mobile App Interface",
            "description": "Create wireframes and mockups for a mobile application interface",
            "skill_id": 8,  # UI/UX Design
            "xp_reward": 120,
            "difficulty": "hard"
        },
        {
            "title": "Run 5K Without Stopping",
            "description": "Complete a 5-kilometer run without taking any walking breaks",
            "skill_id": 10,  # Running
            "xp_reward": 80,
            "difficulty": "medium"
        },
        {
            "title": "Learn 50 New English Words",
            "description": "Study and memorize 50 new English vocabulary words with their meanings",
            "skill_id": 6,  # English
            "xp_reward": 60,
            "difficulty": "easy"
        },
        {
            "title": "Create a Marketing Campaign",
            "description": "Develop a complete digital marketing campaign for a product or service",
            "skill_id": 9,  # Digital Marketing
            "xp_reward": 200,
            "difficulty": "hard"
        }
    ]

    print("Creating sample quests...")
    for quest_data in quests_data:
        quest = Quest(**quest_data)
        db.add(quest)
    
    db.commit()
    print(f"Created {len(quests_data)} quests")

    # Create sample achievements
    achievements_data = [
        {
            "name": "First Steps",
            "description": "Complete your first quest",
            "condition": '{"type": "quests_completed", "count": 1}',
            "badge_url": "/badges/first-steps.png",
            "xp_reward": 25
        },
        {
            "name": "Skill Collector",
            "description": "Add 5 different skills to your profile",
            "condition": '{"type": "skills_count", "count": 5}',
            "badge_url": "/badges/skill-collector.png",
            "xp_reward": 50
        },
        {
            "name": "Quest Master",
            "description": "Complete 10 quests",
            "condition": '{"type": "quests_completed", "count": 10}',
            "badge_url": "/badges/quest-master.png",
            "xp_reward": 100
        },
        {
            "name": "Level Up",
            "description": "Reach level 5 in any skill",
            "condition": '{"type": "skill_level", "level": 5}',
            "badge_url": "/badges/level-up.png",
            "xp_reward": 75
        },
        {
            "name": "Jack of All Trades",
            "description": "Have skills in all 5 categories",
            "condition": '{"type": "categories_covered", "count": 5}',
            "badge_url": "/badges/jack-of-all-trades.png",
            "xp_reward": 150
        }
    ]

    print("Creating sample achievements...")
    for achievement_data in achievements_data:
        achievement = Achievement(**achievement_data)
        db.add(achievement)
    
    db.commit()
    print(f"Created {len(achievements_data)} achievements")

    print("\n✅ Sample data created successfully!")
    print("\nYou can now:")
    print("1. Register a new user account")
    print("2. Add skills to your profile")
    print("3. Start completing quests")
    print("4. Track your progress on the dashboard")

if __name__ == "__main__":
    create_sample_data()
    db.close()
