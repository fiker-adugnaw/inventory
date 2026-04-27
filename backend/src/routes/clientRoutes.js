const express = require('express');
const router = express.Router();
const clientController = require('../controllers/clientController');
const { protect } = require('../middleware/auth');
const { activeUser } = require('../middleware/activeUser');
const { upload } = require('../middleware/upload'); // Reusing upload middleware

// All routes require login
router.use(protect);

/**
 * @route   GET /api/client/dashboard
 * @desc    Get aggregated dashboard data
 */
router.get('/dashboard', clientController.getDashboard);

/**
 * @route   POST /api/client/ai-guidance
 * @desc    Get AI legal guidance (ACTIVE users only)
 */
router.post('/ai-guidance', activeUser, clientController.getAIGuidance);

/**
 * @route   GET /api/client/lawyers
 * @desc    Browse approved lawyers
 */
router.get('/lawyers', clientController.getLawyers);

/**
 * @route   POST /api/client/pro-bono
 * @desc    Request pro-bono aid
 */
router.post('/pro-bono', activeUser, clientController.requestProBono);

/**
 * @route   PATCH /api/client/sms-settings
 * @desc    Update SMS notification settings
 */
router.patch('/sms-settings', clientController.updateSMSSettings);

/**
 * @route   POST /api/client/upload-document
 * @desc    Upload personal legal documents
 */
router.post('/upload-document', upload.single('document'), clientController.uploadDocument);

module.exports = router;