const cron = require('node-cron');
const Appointment = require('../models/Appointment');
const smsService = require('../services/smsService');
const features = require('../config/features');

/**
 * Run every 15 minutes to check for upcoming appointments
 */
const startSmsWorker = () => {
    console.log('🤖 SMS Reminder Worker Initialized');

    cron.schedule('*/15 * * * *', async () => {
        try {
            const leadTime = features.SMS_REMINDER_LEAD_TIME_MIN || 30;
            const now = new Date();
            const future = new Date(now.getTime() + leadTime * 60000);

            // Find appointments starting soon that haven't had a reminder sent
            const upcoming = await Appointment.find({
                dateTime: { $gte: now, $lte: future },
                status: 'CONFIRMED',
                reminderSent: false
            }).populate('clientId professionalId');

            for (const app of upcoming) {
                try {
                    // Send to Client
                    if (app.clientId.smsEnabled && app.clientId.phone) {
                        await smsService.sendAppointmentReminder(
                            app.clientId.phone,
                            app.clientId.fullName,
                            app.dateTime,
                            app.professionalId.fullName
                        );
                    }

                    // Mark as sent
                    app.reminderSent = true;
                    await app.save();
                    console.log(`✅ Reminder sent for appointment ${app._id}`);
                } catch (innerErr) {
                    console.error(`❌ Worker failed for app ${app._id}:`, innerErr.message);
                }
            }
        } catch (err) {
            console.error('❌ SMS Worker Error:', err.message);
        }
    });
};

module.exports = startSmsWorker;
