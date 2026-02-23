module.exports = (sequelize, DataTypes) => {
    const QuizAttempt = sequelize.define('QuizAttempt', {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        user_id: { type: DataTypes.INTEGER, allowNull: false },
        quiz_id: { type: DataTypes.INTEGER, allowNull: false },
        score: { type: DataTypes.INTEGER, defaultValue: 0 },
        correct_answers: { type: DataTypes.INTEGER, defaultValue: 0 },
        total_questions: { type: DataTypes.INTEGER, defaultValue: 0 },
        time_taken: { type: DataTypes.INTEGER, defaultValue: 0 }
    }, { 
        underscored: true,
        tableName: 'QuizAttempts'
    });
    return QuizAttempt;
};