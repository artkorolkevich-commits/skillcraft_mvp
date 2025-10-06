import React from 'react';
import { motion } from 'framer-motion';
import { Target, Clock, Star, CheckCircle, Play, Calendar } from 'lucide-react';

const QuestCard = ({ quest, skill, onAssignQuest, onCompleteQuest }) => {
  const getDifficultyColor = (difficulty) => {
    const colors = {
      easy: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      hard: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    };
    return colors[difficulty] || colors.medium;
  };

  const getDifficultyIcon = (difficulty) => {
    const icons = {
      easy: '🟢',
      medium: '🟡',
      hard: '🔴',
    };
    return icons[difficulty] || icons.medium;
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString();
  };

  const isOverdue = (deadline) => {
    if (!deadline) return false;
    return new Date(deadline) < new Date();
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="card hover:shadow-lg transition-shadow"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Target className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {quest.title}
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(quest.difficulty)}`}>
                {getDifficultyIcon(quest.difficulty)} {quest.difficulty}
              </span>
              {skill && (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {skill.name}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center space-x-1 text-yellow-600 dark:text-yellow-400">
            <Star className="w-4 h-4" />
            <span className="font-semibold">{quest.xp_reward}</span>
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">XP Reward</div>
        </div>
      </div>

      {/* Description */}
      {quest.description && (
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {quest.description}
        </p>
      )}

      {/* Deadline */}
      {quest.deadline && (
        <div className="flex items-center space-x-2 mb-4">
          <Calendar className="w-4 h-4 text-gray-500" />
          <span className={`text-sm ${isOverdue(quest.deadline) ? 'text-red-600' : 'text-gray-600 dark:text-gray-400'}`}>
            Due: {formatDate(quest.deadline)}
            {isOverdue(quest.deadline) && ' (Overdue)'}
          </span>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onAssignQuest(quest.id)}
            className="flex items-center space-x-1 px-3 py-2 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors text-sm"
          >
            <Play className="w-4 h-4" />
            <span>Start Quest</span>
          </button>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onCompleteQuest(quest.id)}
            className="flex items-center space-x-1 px-3 py-2 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 rounded-lg hover:bg-green-200 dark:hover:bg-green-800 transition-colors text-sm"
          >
            <CheckCircle className="w-4 h-4" />
            <span>Complete</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default QuestCard;
