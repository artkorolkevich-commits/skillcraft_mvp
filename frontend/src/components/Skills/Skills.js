import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { skillsAPI, userSkillsAPI } from '../../services/api';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Star, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';
import SkillCard from './SkillCard';
import AddSkillModal from './AddSkillModal';
import SkillProgress from './SkillProgress';

const Skills = () => {
  const { user } = useAuth();
  const [skills, setSkills] = useState([]);
  const [userSkills, setUserSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'technical', label: 'Technical' },
    { value: 'management', label: 'Management' },
    { value: 'language', label: 'Language' },
    { value: 'creative', label: 'Creative' },
    { value: 'sports', label: 'Sports' },
  ];

  useEffect(() => {
    fetchSkills();
    fetchUserSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await skillsAPI.getAll();
      setSkills(response.data);
    } catch (error) {
      toast.error('Failed to fetch skills');
    }
  };

  const fetchUserSkills = async () => {
    try {
      const response = await userSkillsAPI.getUserSkills(user.id);
      setUserSkills(response.data);
    } catch (error) {
      toast.error('Failed to fetch user skills');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSkill = async (skillId) => {
    try {
      await userSkillsAPI.addUserSkill(user.id, { skill_id: skillId });
      toast.success('Skill added successfully!');
      fetchUserSkills();
    } catch (error) {
      toast.error('Failed to add skill');
    }
  };

  const handleAddXP = async (skillId, xp) => {
    try {
      await userSkillsAPI.addXP(user.id, skillId, xp);
      toast.success(`${xp} XP added!`);
      fetchUserSkills();
    } catch (error) {
      toast.error('Failed to add XP');
    }
  };

  const filteredSkills = skills.filter(skill => {
    const matchesSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const userSkillIds = userSkills.map(us => us.skill_id);
  const availableSkills = filteredSkills.filter(skill => !userSkillIds.includes(skill.id));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="text-gray-600">Loading skills...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Skills Development
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track and level up your skills
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary mt-4 md:mt-0"
          >
            <Plus className="w-5 h-5" />
            Add New Skill
          </button>
        </motion.div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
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
                {userSkills.length}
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
                {userSkills.reduce((sum, us) => sum + us.current_xp, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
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
              <p className="text-sm text-gray-600 dark:text-gray-400">Average Level</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {userSkills.length > 0 
                  ? Math.round(userSkills.reduce((sum, us) => sum + us.current_level, 0) / userSkills.length)
                  : 0
                }
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input pl-10"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="form-input pl-10 pr-8"
          >
            {categories.map(category => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* User Skills */}
      {userSkills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Your Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userSkills.map((userSkill, index) => (
              <motion.div
                key={userSkill.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <SkillProgress
                  userSkill={userSkill}
                  skill={skills.find(s => s.id === userSkill.skill_id)}
                  onAddXP={handleAddXP}
                />
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Available Skills */}
      {availableSkills.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Available Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableSkills.map((skill, index) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <SkillCard
                  skill={skill}
                  onAddSkill={handleAddSkill}
                />
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Add Skill Modal */}
      {showAddModal && (
        <AddSkillModal
          onClose={() => setShowAddModal(false)}
          onAddSkill={handleAddSkill}
          availableSkills={availableSkills}
        />
      )}
    </div>
  );
};

export default Skills;
