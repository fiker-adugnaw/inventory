const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');
const { activeUser } = require('../middleware/activeUser');

// Public webhook route (called by Chapa)
router.post('/webhook', paymentController.handleWebhook);

// Protected routes
router.use(protect);
router.use(activeUser);

router.post('/initialize', paymentController.initializePayment);
router.get('/status/:tx_ref', paymentController.getPaymentStatus);

module.exports = router;
