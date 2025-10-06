from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List, Optional
import json

from database import engine, get_db
from models import Base, User, Skill, UserSkill, Quest, UserQuest, Achievement, UserAchievement
from schemas import (
    UserCreate, User as UserSchema, Token, UserSkillCreate, UserSkill as UserSkillSchema,
    SkillCreate, Skill as SkillSchema, QuestCreate, Quest as QuestSchema,
    UserQuestCreate, UserQuest as UserQuestSchema, DashboardStats
)
from auth import (
    authenticate_user, create_access_token, get_current_user, get_password_hash,
    ACCESS_TOKEN_EXPIRE_MINUTES
)

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="SkillCraft API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Auth endpoints
@app.post("/api/auth/register", response_model=UserSchema)
def register(user: UserCreate, db: Session = Depends(get_db)):
    # Check if user already exists
    db_user = db.query(User).filter(User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create new user
    hashed_password = get_password_hash(user.password)
    db_user = User(
        email=user.email,
        name=user.name,
        hashed_password=hashed_password
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.post("/api/auth/login", response_model=Token)
def login(user: UserCreate, db: Session = Depends(get_db)):
    user = authenticate_user(db, user.email, user.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    
    # Update last login
    user.last_login = datetime.utcnow()
    db.commit()
    
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/api/auth/me", response_model=UserSchema)
def get_current_user_info(current_user: User = Depends(get_current_user)):
    return current_user

# Skills endpoints
@app.get("/api/skills", response_model=List[SkillSchema])
def get_skills(db: Session = Depends(get_db)):
    return db.query(Skill).all()

@app.post("/api/skills", response_model=SkillSchema)
def create_skill(skill: SkillCreate, db: Session = Depends(get_db)):
    db_skill = Skill(**skill.dict())
    db.add(db_skill)
    db.commit()
    db.refresh(db_skill)
    return db_skill

@app.get("/api/skills/{skill_id}", response_model=SkillSchema)
def get_skill(skill_id: int, db: Session = Depends(get_db)):
    skill = db.query(Skill).filter(Skill.id == skill_id).first()
    if not skill:
        raise HTTPException(status_code=404, detail="Skill not found")
    return skill

@app.put("/api/skills/{skill_id}", response_model=SkillSchema)
def update_skill(skill_id: int, skill: SkillCreate, db: Session = Depends(get_db)):
    db_skill = db.query(Skill).filter(Skill.id == skill_id).first()
    if not db_skill:
        raise HTTPException(status_code=404, detail="Skill not found")
    
    for key, value in skill.dict().items():
        setattr(db_skill, key, value)
    
    db.commit()
    db.refresh(db_skill)
    return db_skill

# User Skills endpoints
@app.get("/api/users/{user_id}/skills", response_model=List[UserSkillSchema])
def get_user_skills(user_id: int, db: Session = Depends(get_db)):
    return db.query(UserSkill).filter(UserSkill.user_id == user_id).all()

@app.post("/api/users/{user_id}/skills", response_model=UserSkillSchema)
def add_user_skill(user_id: int, user_skill: UserSkillCreate, db: Session = Depends(get_db)):
    # Check if user skill already exists
    existing = db.query(UserSkill).filter(
        UserSkill.user_id == user_id,
        UserSkill.skill_id == user_skill.skill_id
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="User already has this skill")
    
    db_user_skill = UserSkill(user_id=user_id, **user_skill.dict())
    db.add(db_user_skill)
    db.commit()
    db.refresh(db_user_skill)
    return db_user_skill

@app.post("/api/users/{user_id}/skills/{skill_id}/xp")
def add_xp_to_skill(user_id: int, skill_id: int, xp: int, db: Session = Depends(get_db)):
    user_skill = db.query(UserSkill).filter(
        UserSkill.user_id == user_id,
        UserSkill.skill_id == skill_id
    ).first()
    
    if not user_skill:
        raise HTTPException(status_code=404, detail="User skill not found")
    
    user_skill.current_xp += xp
    
    # Check for level up (simplified: 100 XP per level)
    while user_skill.current_xp >= user_skill.current_level * 100:
        user_skill.current_xp -= user_skill.current_level * 100
        user_skill.current_level += 1
    
    user_skill.updated_at = datetime.utcnow()
    db.commit()
    return {"message": "XP added successfully", "new_level": user_skill.current_level}

# Quests endpoints
@app.get("/api/quests", response_model=List[QuestSchema])
def get_quests(user_id: Optional[int] = None, db: Session = Depends(get_db)):
    if user_id:
        # Get user's quests
        user_quests = db.query(UserQuest).filter(UserQuest.user_id == user_id).all()
        quest_ids = [uq.quest_id for uq in user_quests]
        return db.query(Quest).filter(Quest.id.in_(quest_ids)).all()
    return db.query(Quest).all()

@app.post("/api/quests", response_model=QuestSchema)
def create_quest(quest: QuestCreate, db: Session = Depends(get_db)):
    db_quest = Quest(**quest.dict())
    db.add(db_quest)
    db.commit()
    db.refresh(db_quest)
    return db_quest

@app.post("/api/users/{user_id}/quests", response_model=UserQuestSchema)
def assign_quest_to_user(user_id: int, quest_id: int, db: Session = Depends(get_db)):
    # Check if quest is already assigned
    existing = db.query(UserQuest).filter(
        UserQuest.user_id == user_id,
        UserQuest.quest_id == quest_id
    ).first()
    
    if existing:
        raise HTTPException(status_code=400, detail="Quest already assigned to user")
    
    db_user_quest = UserQuest(user_id=user_id, quest_id=quest_id)
    db.add(db_user_quest)
    db.commit()
    db.refresh(db_user_quest)
    return db_user_quest

@app.put("/api/users/{user_id}/quests/{quest_id}/complete")
def complete_quest(user_id: int, quest_id: int, db: Session = Depends(get_db)):
    user_quest = db.query(UserQuest).filter(
        UserQuest.user_id == user_id,
        UserQuest.quest_id == quest_id
    ).first()
    
    if not user_quest:
        raise HTTPException(status_code=404, detail="User quest not found")
    
    user_quest.status = "completed"
    user_quest.completed_at = datetime.utcnow()
    
    # Add XP to related skill
    quest = db.query(Quest).filter(Quest.id == quest_id).first()
    if quest and quest.skill_id:
        user_skill = db.query(UserSkill).filter(
            UserSkill.user_id == user_id,
            UserSkill.skill_id == quest.skill_id
        ).first()
        
        if user_skill:
            user_skill.current_xp += quest.xp_reward
            # Check for level up
            while user_skill.current_xp >= user_skill.current_level * 100:
                user_skill.current_xp -= user_skill.current_level * 100
                user_skill.current_level += 1
            user_skill.updated_at = datetime.utcnow()
    
    db.commit()
    return {"message": "Quest completed successfully"}

# Dashboard endpoint
@app.get("/api/dashboard", response_model=DashboardStats)
def get_dashboard(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    user_id = current_user.id
    
    # Get user skills
    user_skills = db.query(UserSkill).filter(UserSkill.user_id == user_id).all()
    total_skills = len(user_skills)
    total_xp = sum(us.current_xp for us in user_skills)
    
    # Get user quests
    user_quests = db.query(UserQuest).filter(UserQuest.user_id == user_id).all()
    completed_quests = len([uq for uq in user_quests if uq.status == "completed"])
    active_quests = len([uq for uq in user_quests if uq.status == "active"])
    
    # Get achievements
    user_achievements = db.query(UserAchievement).filter(UserAchievement.user_id == user_id).all()
    achievements_count = len(user_achievements)
    
    # Skills by category
    skills_by_category = {}
    for us in user_skills:
        skill = db.query(Skill).filter(Skill.id == us.skill_id).first()
        if skill:
            category = skill.category
            if category not in skills_by_category:
                skills_by_category[category] = 0
            skills_by_category[category] += 1
    
    # Recent activity (simplified)
    recent_activity = []
    for uq in user_quests[-5:]:  # Last 5 quests
        quest = db.query(Quest).filter(Quest.id == uq.quest_id).first()
        if quest:
            recent_activity.append({
                "type": "quest",
                "title": quest.title,
                "status": uq.status,
                "date": uq.started_at.isoformat()
            })
    
    return DashboardStats(
        total_skills=total_skills,
        total_xp=total_xp,
        completed_quests=completed_quests,
        active_quests=active_quests,
        achievements_count=achievements_count,
        skills_by_category=skills_by_category,
        recent_activity=recent_activity
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
