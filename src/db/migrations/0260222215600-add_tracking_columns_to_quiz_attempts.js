'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const tableInfo = await queryInterface.describeTable('QuizAttempts');

    // Safe add para sa correct_answers
    if (!tableInfo.correct_answers) {
      await queryInterface.addColumn('QuizAttempts', 'correct_answers', {
        type: Sequelize.INTEGER,
        defaultValue: 0,
        allowNull: false,
        after: 'score'
      });
    }

    // Safe add para sa total_questions
    if (!tableInfo.total_questions) {
      await queryInterface.addColumn('QuizAttempts', 'total_questions', {
        type: Sequelize.INTEGER,
        defaultValue: 0,
        allowNull: false,
        after: 'correct_answers'
      });
    }

    // Safe add para sa time_taken
    if (!tableInfo.time_taken) {
      await queryInterface.addColumn('QuizAttempts', 'time_taken', {
        type: Sequelize.INTEGER,
        defaultValue: 0,
        allowNull: false,
        after: 'total_questions'
      });
    }
  },

  async down(queryInterface, Sequelize) {
    // Rollback logic
    await queryInterface.removeColumn('QuizAttempts', 'correct_answers');
    await queryInterface.removeColumn('QuizAttempts', 'total_questions');
    await queryInterface.removeColumn('QuizAttempts', 'time_taken');
  }
};