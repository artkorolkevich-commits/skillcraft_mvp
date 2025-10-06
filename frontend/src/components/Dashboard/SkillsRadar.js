import React from 'react';
import { motion } from 'framer-motion';

const SkillsRadar = ({ userSkills, skills }) => {
  // Calculate average level for each category
  const categoryStats = {};
  
  userSkills.forEach(userSkill => {
    const skill = skills.find(s => s.id === userSkill.skill_id);
    if (skill) {
      if (!categoryStats[skill.category]) {
        categoryStats[skill.category] = {
          totalLevel: 0,
          count: 0,
          skills: []
        };
      }
      categoryStats[skill.category].totalLevel += userSkill.current_level;
      categoryStats[skill.category].count++;
      categoryStats[skill.category].skills.push({
        name: skill.name,
        level: userSkill.current_level
      });
    }
  });

  const categories = Object.keys(categoryStats);
  const maxLevel = 10; // Maximum level for scaling

  if (categories.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="w-32 h-32 mx-auto mb-4 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
          <span className="text-gray-400 text-2xl">📊</span>
        </div>
        <p className="text-gray-500 dark:text-gray-400">
          Add more skills to see your radar chart
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      {/* Radar Chart */}
      <div className="relative w-64 h-64 mb-6">
        <svg width="256" height="256" className="absolute inset-0">
          {/* Background circles */}
          {[1, 2, 3, 4, 5].map(level => (
            <circle
              key={level}
              cx="128"
              cy="128"
              r={level * 20}
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="1"
              className="dark:stroke-gray-600"
            />
          ))}
          
          {/* Category lines */}
          {categories.map((category, index) => {
            const angle = (index * 2 * Math.PI) / categories.length - Math.PI / 2;
            const x = 128 + 100 * Math.cos(angle);
            const y = 128 + 100 * Math.sin(angle);
            
            return (
              <line
                key={category}
                x1="128"
                y1="128"
                x2={x}
                y2={y}
                stroke="#e5e7eb"
                strokeWidth="1"
                className="dark:stroke-gray-600"
              />
            );
          })}
          
          {/* Skill area polygon */}
          <polygon
            points={categories.map((category, index) => {
              const angle = (index * 2 * Math.PI) / categories.length - Math.PI / 2;
              const avgLevel = categoryStats[category].totalLevel / categoryStats[category].count;
              const radius = (avgLevel / maxLevel) * 100;
              const x = 128 + radius * Math.cos(angle);
              const y = 128 + radius * Math.sin(angle);
              return `${x},${y}`;
            }).join(' ')}
            fill="rgba(59, 130, 246, 0.2)"
            stroke="rgb(59, 130, 246)"
            strokeWidth="2"
          />
        </svg>
        
        {/* Category labels */}
        {categories.map((category, index) => {
          const angle = (index * 2 * Math.PI) / categories.length - Math.PI / 2;
          const x = 128 + 120 * Math.cos(angle);
          const y = 128 + 120 * Math.sin(angle);
          
          return (
            <div
              key={category}
              className="absolute text-xs font-medium text-gray-700 dark:text-gray-300"
              style={{
                left: x - 20,
                top: y - 10,
                transform: 'translate(-50%, -50%)'
              }}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-4 w-full">
        {categories.map(category => {
          const avgLevel = categoryStats[category].totalLevel / categoryStats[category].count;
          const percentage = (avgLevel / maxLevel) * 100;
          
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                  {category}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Lv.{Math.round(avgLevel)}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                <motion.div
                  className="bg-blue-600 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {categoryStats[category].count} skill{categoryStats[category].count !== 1 ? 's' : ''}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillsRadar;
