import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Plus, TrendingUp, Award } from 'lucide-react';

const SkillProgress = ({ userSkill, skill, onAddXP }) => {
  const [showXPInput, setShowXPInput] = useState(false);
  const [xpAmount, setXpAmount] = useState(10);

  const getCategoryColor = (category) => {
    const colors = {
      technical: 'from-blue-500 to-blue-600',
      management: 'from-green-500 to-green-600',
      language: 'from-purple-500 to-purple-600',
      creative: 'from-pink-500 to-pink-600',
      sports: 'from-orange-500 to-orange-600',
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      technical: '💻',
      management: '👥',
      language: '🌍',
      creative: '🎨',
      sports: '⚽',
    };
    return icons[category] || '⭐';
  };

  const currentLevelXP = userSkill.current_level * 100;
  const nextLevelXP = (userSkill.current_level + 1) * 100;
  const progressPercentage = (userSkill.current_xp / currentLevelXP) * 100;

  const handleAddXP = () => {
    onAddXP(userSkill.skill_id, xpAmount);
    setShowXPInput(false);
    setXpAmount(10);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="card hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{getCategoryIcon(skill?.category)}</div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {skill?.name}
            </h3>
            <div className="flex items-center space-x-2">
              <div className="level-badge">
                {userSkill.current_level}
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Level {userSkill.current_level}
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={() => setShowXPInput(!showXPInput)}
          className="p-2 rounded-lg bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-800 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
          <span>{userSkill.current_xp} XP</span>
          <span>{currentLevelXP} XP to next level</span>
        </div>
        <div className="progress-bar">
          <motion.div
            className={`progress-fill bg-gradient-to-r ${getCategoryColor(skill?.category)}`}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progressPercentage, 100)}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* XP Input */}
      {showXPInput && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
        >
          <div className="flex items-center space-x-2">
            <input
              type="number"
              min="1"
              max="100"
              value={xpAmount}
              onChange={(e) => setXpAmount(parseInt(e.target.value) || 1)}
              className="flex-1 form-input text-sm"
              placeholder="XP amount"
            />
            <button
              onClick={handleAddXP}
              className="btn btn-primary text-sm px-3 py-2"
            >
              Add XP
            </button>
          </div>
        </motion.div>
      )}

      {/* Stats */}
      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
        <div className="flex items-center space-x-1">
          <TrendingUp className="w-4 h-4" />
          <span>{userSkill.current_xp} total XP</span>
        </div>
        <div className="flex items-center space-x-1">
          <Award className="w-4 h-4" />
          <span>Target: Lv.{userSkill.target_level}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default SkillProgress;
