import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Target, Star, ArrowRight } from 'lucide-react';

const Recommendations = ({ userSkills, skills, categoryStats }) => {
  const getRecommendations = () => {
    const recommendations = [];

    // Find weakest category
    if (Object.keys(categoryStats).length > 1) {
      const weakestCategory = Object.entries(categoryStats)
        .sort(([,a], [,b]) => (a.totalLevel / a.count) - (b.totalLevel / b.count))[0];
      
      if (weakestCategory) {
        recommendations.push({
          type: 'balance',
          title: 'Balance Your Skills',
          description: `Your ${weakestCategory[0]} skills need attention. Consider focusing on this area.`,
          action: 'Explore Skills',
          priority: 'high'
        });
      }
    }

    // Find skills close to leveling up
    const nearLevelUp = userSkills
      .filter(us => {
        const xpNeeded = (us.current_level + 1) * 100 - us.current_xp;
        return xpNeeded <= 50 && xpNeeded > 0;
      })
      .slice(0, 2);

    nearLevelUp.forEach(us => {
      const skill = skills.find(s => s.id === us.skill_id);
      if (skill) {
        const xpNeeded = (us.current_level + 1) * 100 - us.current_xp;
        recommendations.push({
          type: 'levelup',
          title: `Almost Level Up!`,
          description: `${skill.name} needs only ${xpNeeded} more XP to reach level ${us.current_level + 1}.`,
          action: 'Add XP',
          priority: 'medium',
          skillId: us.skill_id
        });
      }
    });

    // Suggest new skills if user has few skills
    if (userSkills.length < 5) {
      recommendations.push({
        type: 'expand',
        title: 'Expand Your Skills',
        description: 'Add more skills to your profile to get better insights and recommendations.',
        action: 'Add Skills',
        priority: 'medium'
      });
    }

    // Suggest quests if no recent activity
    recommendations.push({
      type: 'quests',
      title: 'Start a Quest',
      description: 'Complete quests to earn XP and level up your skills faster.',
      action: 'View Quests',
      priority: 'low'
    });

    return recommendations.slice(0, 4); // Limit to 4 recommendations
  };

  const recommendations = getRecommendations();

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20';
      case 'medium':
        return 'border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20';
      case 'low':
        return 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20';
      default:
        return 'border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900/20';
    }
  };

  const getPriorityIcon = (type) => {
    switch (type) {
      case 'balance':
        return <TrendingUp className="w-4 h-4" />;
      case 'levelup':
        return <Star className="w-4 h-4" />;
      case 'expand':
        return <Target className="w-4 h-4" />;
      case 'quests':
        return <Target className="w-4 h-4" />;
      default:
        return <ArrowRight className="w-4 h-4" />;
    }
  };

  if (recommendations.length === 0) {
    return (
      <div className="text-center py-8">
        <Target className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 dark:text-gray-400">
          No recommendations available
        </p>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
          Keep developing your skills to get personalized recommendations
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {recommendations.map((rec, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`p-4 rounded-lg border ${getPriorityColor(rec.priority)}`}
        >
          <div className="flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-sm">
              {getPriorityIcon(rec.type)}
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                {rec.title}
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
                {rec.description}
              </p>
              
              <button className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 flex items-center space-x-1">
                <span>{rec.action}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Recommendations;
