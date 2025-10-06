import React from 'react';
import { motion } from 'framer-motion';
import { Target, Star, Award, Clock } from 'lucide-react';

const RecentActivity = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'quest':
        return <Target className="w-4 h-4" />;
      case 'skill':
        return <Star className="w-4 h-4" />;
      case 'achievement':
        return <Award className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getActivityColor = (type, status) => {
    if (type === 'quest') {
      switch (status) {
        case 'completed':
          return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900';
        case 'active':
          return 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900';
        case 'failed':
          return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900';
        default:
          return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900';
      }
    }
    return 'text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900';
  };

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  if (activities.length === 0) {
    return (
      <div className="text-center py-8">
        <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 dark:text-gray-400">
          No recent activity
        </p>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
          Start completing quests to see your activity here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities.map((activity, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
        >
          <div className={`p-2 rounded-lg ${getActivityColor(activity.type, activity.status)}`}>
            {getActivityIcon(activity.type)}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {activity.title}
              </p>
              <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                {formatTimeAgo(activity.date)}
              </span>
            </div>
            
            {activity.status && (
              <div className="flex items-center space-x-2 mt-1">
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  activity.status === 'completed' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : activity.status === 'active'
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                    : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                }`}>
                  {activity.status}
                </span>
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default RecentActivity;
