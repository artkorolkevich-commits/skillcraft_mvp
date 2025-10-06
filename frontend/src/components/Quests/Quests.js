import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { questsAPI, skillsAPI } from '../../services/api';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Target, Clock, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import QuestCard from './QuestCard';
import CreateQuestModal from './CreateQuestModal';

const Quests = () => {
  const { user } = useAuth();
  const [quests, setQuests] = useState([]);
  const [userQuests, setUserQuests] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const statusOptions = [
    { value: 'all', label: 'All Quests' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
    { value: 'failed', label: 'Failed' },
  ];

  useEffect(() => {
    fetchQuests();
    fetchUserQuests();
    fetchSkills();
  }, []);

  const fetchQuests = async () => {
    try {
      const response = await questsAPI.getAll(user.id);
      setQuests(response.data);
    } catch (error) {
      toast.error('Failed to fetch quests');
    }
  };

  const fetchUserQuests = async () => {
    try {
      // This would be a separate endpoint to get user's quest assignments
      // For now, we'll use the quests data
      setUserQuests([]);
    } catch (error) {
      toast.error('Failed to fetch user quests');
    } finally {
      setLoading(false);
    }
  };

  const fetchSkills = async () => {
    try {
      const response = await skillsAPI.getAll();
      setSkills(response.data);
    } catch (error) {
      toast.error('Failed to fetch skills');
    }
  };

  const handleCreateQuest = async (questData) => {
    try {
      const response = await questsAPI.create(questData);
      toast.success('Quest created successfully!');
      fetchQuests();
      return response.data;
    } catch (error) {
      toast.error('Failed to create quest');
      throw error;
    }
  };

  const handleAssignQuest = async (questId) => {
    try {
      await questsAPI.assignToUser(user.id, questId);
      toast.success('Quest assigned successfully!');
      fetchUserQuests();
    } catch (error) {
      toast.error('Failed to assign quest');
    }
  };

  const handleCompleteQuest = async (questId) => {
    try {
      await questsAPI.complete(user.id, questId);
      toast.success('Quest completed! XP awarded!');
      fetchUserQuests();
    } catch (error) {
      toast.error('Failed to complete quest');
    }
  };

  const filteredQuests = quests.filter(quest => {
    const matchesSearch = quest.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || quest.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const activeQuests = userQuests.filter(uq => uq.status === 'active');
  const completedQuests = userQuests.filter(uq => uq.status === 'completed');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="text-gray-600">Loading quests...</span>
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
              Quests & Goals
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Complete quests to earn XP and level up your skills
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn btn-primary mt-4 md:mt-0"
          >
            <Plus className="w-5 h-5" />
            Create Quest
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
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Quests</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {activeQuests.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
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
              <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {completedQuests.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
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
              <p className="text-sm text-gray-600 dark:text-gray-400">Total XP Earned</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {completedQuests.reduce((sum, uq) => {
                  const quest = quests.find(q => q.id === uq.quest_id);
                  return sum + (quest?.xp_reward || 0);
                }, 0)}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-purple-600 dark:text-purple-400" />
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
            placeholder="Search quests..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input pl-10"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="form-input pl-10 pr-8"
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredQuests.map((quest, index) => (
          <motion.div
            key={quest.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <QuestCard
              quest={quest}
              skill={skills.find(s => s.id === quest.skill_id)}
              onAssignQuest={handleAssignQuest}
              onCompleteQuest={handleCompleteQuest}
            />
          </motion.div>
        ))}
      </div>

      {filteredQuests.length === 0 && (
        <div className="text-center py-12">
          <Target className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No quests found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {searchTerm || selectedStatus !== 'all' 
              ? 'Try adjusting your search or filters'
              : 'Create your first quest to get started'
            }
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn btn-primary"
          >
            <Plus className="w-5 h-5" />
            Create Quest
          </button>
        </div>
      )}

      {/* Create Quest Modal */}
      {showCreateModal && (
        <CreateQuestModal
          onClose={() => setShowCreateModal(false)}
          onCreateQuest={handleCreateQuest}
          skills={skills}
        />
      )}
    </div>
  );
};

export default Quests;
