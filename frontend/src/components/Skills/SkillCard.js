import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Star, Target } from 'lucide-react';

const SkillCard = ({ skill, onAddSkill }) => {
  const getCategoryColor = (category) => {
    const colors = {
      technical: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      management: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      language: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      creative: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
      sports: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    };
    return colors[category] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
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

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="card hover:shadow-lg transition-shadow cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{getCategoryIcon(skill.category)}</div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {skill.name}
            </h3>
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(skill.category)}`}>
              {skill.category}
            </span>
          </div>
        </div>
        <button
          onClick={() => onAddSkill(skill.id)}
          className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {skill.description && (
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {skill.description}
        </p>
      )}

      <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
        <div className="flex items-center space-x-1">
          <Target className="w-4 h-4" />
          <span>Level {skill.required_level}+</span>
        </div>
        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4" />
          <span>New Skill</span>
        </div>
      </div>
    </motion.div>
  );
};

export default SkillCard;
