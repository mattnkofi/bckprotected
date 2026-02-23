'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. Table for tracking individual quiz attempts (where answers go)
    await queryInterface.createTable('QuizAttempts', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      user_id: { 
        type: Sequelize.INTEGER, 
        allowNull: false, 
        references: { model: 'Users', key: 'id' } 
      },
      quiz_id: { 
        type: Sequelize.INTEGER, 
        allowNull: false, 
        references: { model: 'Quizzes', key: 'id' } 
      },
      score: { type: Sequelize.INTEGER, defaultValue: 0 },
      correct_answers_count: { type: Sequelize.INTEGER, defaultValue: 0 },
      total_questions: { type: Sequelize.INTEGER, allowNull: false },
      completed_at: { type: Sequelize.DATE, defaultValue: Sequelize.NOW }
    });

    // 2. Table for the overall Rewards/Self-Tracking system
    await queryInterface.createTable('UserGamification', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      user_id: { 
        type: Sequelize.INTEGER, 
        allowNull: false, 
        unique: true,
        references: { model: 'Users', key: 'id' } 
      },
      total_points: { type: Sequelize.INTEGER, defaultValue: 0 },
      current_level: { type: Sequelize.INTEGER, defaultValue: 1 },
      quizzes_completed: { type: Sequelize.INTEGER, defaultValue: 0 },
      updated_at: { type: Sequelize.DATE }
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('QuizAttempts');
    await queryInterface.dropTable('UserGamification');
  }
};