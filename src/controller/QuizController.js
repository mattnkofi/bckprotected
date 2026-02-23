const { Module } = require('../model');
const QuizService = require('../services/QuizService');

class QuizController {
    /**
     * Creates a new gamified quiz linked to a specific module
     */
    async createQuiz(req, res) {
        try {
            const { module_id } = req.body;
            const userId = req.user.id;

            // 1. Verify that the module exists
            const targetModule = await Module.findByPk(module_id);
            if (!targetModule) {
                return res.status(404).json({
                    success: false,
                    message: 'The module you are trying to link this quiz to does not exist.'
                });
            }

            // 2. Create the quiz via service
            const result = await QuizService.createQuiz(req.body, userId);
            
            return res.status(201).json({
                success: true,
                message: 'Gamified quiz created and linked to module successfully',
                quiz: result
            });
        } catch (error) {
            console.error('QuizController.createQuiz error:', error);
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    /**
     * Fetches all quizzes associated with a specific module ID
     */
    async getByModule(req, res) {
        try {
            const { moduleId } = req.params;
            
            const moduleExists = await Module.findByPk(moduleId);
            if (!moduleExists) {
                return res.status(404).json({ success: false, message: 'Module not found' });
            }

            const quizzes = await QuizService.getQuizzesByModule(moduleId);
            return res.status(200).json({ success: true, quizzes: quizzes || [] });
        } catch (error) {
            console.error('QuizController.getByModule error:', error);
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    /**
     * Fetches a single quiz detail by its primary ID
     */
    async getQuizById(req, res) {
        try {
            const result = await QuizService.getQuizById(req.params.id);
            return res.status(200).json({
                success: true,
                quiz: result
            });
        } catch (error) {
            console.error('QuizController.getQuizById error:', error);
            return res.status(404).json({ success: false, message: error.message });
        }
    }

    /**
     * Handles quiz submission, saves attempts, and updates XP/Level
     */
    async submitResults(req, res) {
        try {
            const quizId = req.params.id;
            const userId = req.user.id;
            
            // Inaasahang payload mula sa frontend:
            // { pointsEarned: number, correctCount: number, totalQuestions: number, timeTaken: number }
            const result = await QuizService.submitAttempt(userId, quizId, req.body);
            
            return res.status(200).json({ 
                success: true, 
                message: 'Progress saved successfully!',
                data: result 
            });
        } catch (error) {
            console.error('QuizController.submitResults error:', error);
            return res.status(500).json({ success: false, message: error.message });
        }
    }
}

module.exports = new QuizController();