const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { protect } = require('../middleware/auth');
const { activeUser } = require('../middleware/activeUser');
const { restrictTo } = require('../middleware/roleCheck');

// All routes require authentication and active status
router.use(protect);

router.get('/my', activeUser, appointmentController.getMyAppointments);
router.get('/available/:lawyerId', appointmentController.getAvailableSlots);

router.post('/', activeUser, appointmentController.createAppointment);
router.put('/:id/cancel', activeUser, appointmentController.cancelAppointment);

// Professional only routes
router.put('/:id/confirm', activeUser, restrictTo('LAWYER', 'VOLUNTEER_ADVISOR', 'PRO_BONO'), appointmentController.confirmAppointment);
router.put('/availability', activeUser, restrictTo('LAWYER', 'VOLUNTEER_ADVISOR', 'PRO_BONO'), appointmentController.updateAvailability);

module.exports = router;