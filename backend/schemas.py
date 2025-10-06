from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
from models import SkillCategory, QuestStatus, QuestDifficulty

# User schemas
class UserBase(BaseModel):
    email: EmailStr
    name: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    created_at: datetime
    last_login: Optional[datetime] = None
    
    class Config:
        from_attributes = True

# Skill schemas
class SkillBase(BaseModel):
    name: str
    category: SkillCategory
    description: Optional[str] = None
    parent_skills: Optional[List[int]] = None
    required_level: int = 1

class SkillCreate(SkillBase):
    pass

class Skill(SkillBase):
    id: int
    
    class Config:
        from_attributes = True

# UserSkill schemas
class UserSkillBase(BaseModel):
    current_level: int = 1
    current_xp: int = 0
    target_level: int = 10

class UserSkillCreate(UserSkillBase):
    skill_id: int

class UserSkill(UserSkillBase):
    id: int
    user_id: int
    skill_id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    skill: Optional[Skill] = None
    
    class Config:
        from_attributes = True

# Quest schemas
class QuestBase(BaseModel):
    title: str
    description: Optional[str] = None
    skill_id: Optional[int] = None
    xp_reward: int
    difficulty: QuestDifficulty = QuestDifficulty.MEDIUM
    deadline: Optional[datetime] = None

class QuestCreate(QuestBase):
    pass

class Quest(QuestBase):
    id: int
    created_at: datetime
    skill: Optional[Skill] = None
    
    class Config:
        from_attributes = True

# UserQuest schemas
class UserQuestBase(BaseModel):
    status: QuestStatus = QuestStatus.ACTIVE

class UserQuestCreate(UserQuestBase):
    quest_id: int

class UserQuest(UserQuestBase):
    id: int
    user_id: int
    quest_id: int
    started_at: datetime
    completed_at: Optional[datetime] = None
    quest: Optional[Quest] = None
    
    class Config:
        from_attributes = True

# Achievement schemas
class AchievementBase(BaseModel):
    name: str
    description: Optional[str] = None
    condition: Optional[str] = None
    badge_url: Optional[str] = None
    xp_reward: int = 0

class Achievement(AchievementBase):
    id: int
    
    class Config:
        from_attributes = True

class UserAchievement(BaseModel):
    id: int
    user_id: int
    achievement_id: int
    unlocked_at: datetime
    achievement: Optional[Achievement] = None
    
    class Config:
        from_attributes = True

# Dashboard schemas
class DashboardStats(BaseModel):
    total_skills: int
    total_xp: int
    completed_quests: int
    active_quests: int
    achievements_count: int
    skills_by_category: dict
    recent_activity: List[dict]

# Auth schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
