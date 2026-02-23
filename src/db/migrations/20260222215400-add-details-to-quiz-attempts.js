'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Pagdagdag ng mga nawawalang columns sa QuizAttempts table
    await queryInterface.addColumn('QuizAttempts', 'correct_answers', {
      type: Sequelize.INTEGER,
      defaultValue: 0,
      allowNull: false,
      after: 'score'
    });

    await queryInterface.addColumn('QuizAttempts', 'total_questions', {
      type: Sequelize.INTEGER,
      defaultValue: 0,
      allowNull: false,
      after: 'correct_answers'
    });

    await queryInterface.addColumn('QuizAttempts', 'time_taken', {
      type: Sequelize.INTEGER,
      defaultValue: 0,
      allowNull: false,
      after: 'total_questions'
    });
  },

  async down(queryInterface, Sequelize) {
    // Reverse logic para sa rollback
    await queryInterface.removeColumn('QuizAttempts', 'correct_answers');
    await queryInterface.removeColumn('QuizAttempts', 'total_questions');
    await queryInterface.removeColumn('QuizAttempts', 'time_taken');
  }
};