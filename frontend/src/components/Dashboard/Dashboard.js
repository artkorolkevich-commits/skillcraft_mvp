import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { dashboardAPI, userSkillsAPI, skillsAPI } from '../../services/api';
import { motion } from 'framer-motion';
import { 
  Star, 
  Target, 
  TrendingUp, 
  Award, 
  Activity,
  BarChart3,
  Calendar,
  Zap
} from 'lucide-react';
import toast from 'react-hot-toast';
import SkillsRadar from './SkillsRadar';
import RecentActivity from './RecentActivity';
import Recommendations from './Recommendations';

const Dashboard = () => {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [userSkills, setUserSkills] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    fetchUserSkills();
    fetchSkills();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await dashboardAPI.getStats();
      setDashboardData(response.data);
    } catch (error) {
      toast.error('Failed to fetch dashboard data');
    }
  };

  const fetchUserSkills = async () => {
    try {
      const response = await userSkillsAPI.getUserSkills(user.id);
      setUserSkills(response.data);
    } catch (error) {
      toast.error('Failed to fetch user skills');
    }
  };

  const fetchSkills = async () => {
    try {
      const response = await skillsAPI.getAll();
      setSkills(response.data);
    } catch (error) {
      toast.error('Failed to fetch skills');
    } finally {
      setLoading(false);
    }
  };

  const getTopSkills = () => {
    return userSkills
      .sort((a, b) => b.current_level - a.current_level)
      .slice(0, 5)
      .map(us => ({
        ...us,
        skill: skills.find(s => s.id === us.skill_id)
      }))
      .filter(item => item.skill);
  };

  const getSkillsByCategory = () => {
    const categoryStats = {};
    userSkills.forEach(us => {
      const skill = skills.find(s => s.id === us.skill_id);
      if (skill) {
        if (!categoryStats[skill.category]) {
          categoryStats[skill.category] = {
            count: 0,
            totalLevel: 0,
            totalXP: 0
          };
        }
        categoryStats[skill.category].count++;
        categoryStats[skill.category].totalLevel += us.current_level;
        categoryStats[skill.category].totalXP += us.current_xp;
      }
    });
    return categoryStats;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="text-gray-600">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  const topSkills = getTopSkills();
  const categoryStats = getSkillsByCategory();

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome back, {user.name}! 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Ready to level up your skills today?
        </p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Skills</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardData?.total_skills || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total XP</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardData?.total_xp || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Completed Quests</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardData?.completed_quests || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Achievements</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {dashboardData?.achievements_count || 0}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Top Skills & Skills Radar */}
        <div className="lg:col-span-2 space-y-8">
          {/* Top Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Top Skills
              </h2>
              <TrendingUp className="w-5 h-5 text-gray-500" />
            </div>
            
            {topSkills.length > 0 ? (
              <div className="space-y-4">
                {topSkills.map((userSkill, index) => (
                  <div key={userSkill.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="level-badge">
                        {userSkill.current_level}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-white">
                          {userSkill.skill.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {userSkill.current_xp} XP • {userSkill.skill.category}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        Level {userSkill.current_level}
                      </div>
                      <div className="text-xs text-gray-500">
                        #{index + 1}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">
                  No skills yet. Start adding skills to see your progress!
                </p>
              </div>
            )}
          </motion.div>

          {/* Skills Radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Skills Overview
              </h2>
              <BarChart3 className="w-5 h-5 text-gray-500" />
            </div>
            <SkillsRadar userSkills={userSkills} skills={skills} />
          </motion.div>
        </div>

        {/* Right Column - Recent Activity & Recommendations */}
        <div className="space-y-8">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Recent Activity
              </h2>
              <Activity className="w-5 h-5 text-gray-500" />
            </div>
            <RecentActivity activities={dashboardData?.recent_activity || []} />
          </motion.div>

          {/* Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Recommendations
              </h2>
              <Target className="w-5 h-5 text-gray-500" />
            </div>
            <Recommendations 
              userSkills={userSkills} 
              skills={skills} 
              categoryStats={categoryStats}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
