// backend/src/services/QuizService.js
const { Quiz, Module, QuizAttempt, UserGamification, ClassroomMember } = require('../model');

class QuizService {
    async createQuiz(quizData, userId) {
        const moduleRecord = await Module.findByPk(quizData.module_id);
        if (!moduleRecord) throw new Error('Reference module not found');

        return await Quiz.create({
            module_id: quizData.module_id,
            title: quizData.title || 'Module Reviewer',
            description: quizData.description,
            quiz_type: quizData.quiz_type || 'time_attack',
            questions_data: quizData.questions_data,
            time_limit: quizData.time_limit || 30,
            points_per_question: quizData.points_per_question || 10, 
            created_by: userId
        });
    }

    /**
     * Submission Logic: Inaayos ang points, level, at progress tracking
     */
async submitAttempt(userId, quizId, results) {
    // 1. Siguraduhing Number ang values para hindi mag-crash ang Sequelize
    const points = parseInt(results.pointsEarned) || 0;
    const correct = parseInt(results.correctCount) || 0;
    const total = parseInt(results.totalQuestions) || 0;
    const time = parseInt(results.timeTaken) || 0;

    // 2. I-save ang attempt
    const attempt = await QuizAttempt.create({
        user_id: userId,
        quiz_id: quizId,
        score: points,
        correct_answers: correct,
        total_questions: total,
        time_taken: time
    });

    // 3. XP at Gamification Update
    const [stats] = await UserGamification.findOrCreate({
        where: { user_id: userId },
        defaults: { total_points: 0, current_level: 1 }
    });

    stats.total_points += points;
    stats.current_level = Math.floor(stats.total_points / 500) + 1;
    await stats.save();

    return { attempt, totalPoints: stats.total_points, level: stats.current_level };
}

    async getQuizzesByModule(moduleId) {
        return await Quiz.findAll({
            where: { module_id: moduleId },
            order: [['created_at', 'DESC']]
        });
    }

    async getQuizById(quizId) {
        const quiz = await Quiz.findByPk(quizId, {
            include: [{
                model: Module,
                as: 'module',
                attributes: ['title', 'category']
            }]
        });
        if (!quiz) throw new Error('Quiz not found');
        return quiz;
    }
}

module.exports = new QuizService();