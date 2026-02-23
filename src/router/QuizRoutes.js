// src/router/QuizRoutes.js
const express = require('express');
const router = express.Router();
const QuizController = require('../controller/QuizController');
const { authenticate } = require('../middleware/AuthMiddleware');

/**
 * Middleware para sa Role-based Access Control
 */
const requireRole = (roles) => {
    return (req, res, next) => {
        const allowedRoles = Array.isArray(roles) ? roles : [roles];
        if (req.user && allowedRoles.includes(req.user.role)) {
            return next();
        }
        return res.status(403).json({ 
            message: 'Access denied: You do not have the required permissions.' 
        });
    };
};

// ===== Public/Shared Routes (Authenticated) =====
router.use(authenticate);

// Lahat ng authenticated users (Player, Educator, Admin) ay pwedeng makita ang quiz info
router.get('/module/:moduleId', QuizController.getByModule);
router.get('/:id', QuizController.getQuizById);

// ===== Student Specific Routes =====
// Tanging 'player' lamang ang pwedeng mag-submit ng quiz results
router.post('/:id/submit', requireRole('player'), QuizController.submitResults);

// ===== Facilitator/Admin Specific Routes =====
// Pinagsama ang duplicate routes at siniguro ang tamang role names (educator/moderator/admin)
router.post(
    '/', 
    requireRole(['admin', 'educator', 'moderator']), 
    QuizController.createQuiz
);

module.exports = router;