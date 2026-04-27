const AfricasTalking = require('africastalking');

// Lazy initialization to prevent crash on missing env vars at startup
let africastalkingInstance = null;
let smsInstance = null;

const getSMS = () => {
    if (!smsInstance) {
        try {
            africastalkingInstance = AfricasTalking({
                apiKey: process.env.AFRICASTALKING_API_KEY,
                username: process.env.AFRICASTALKING_USERNAME
            });
            smsInstance = africastalkingInstance.SMS;
        } catch (err) {
            console.warn('⚠️  AfricasTalking not initialized (missing env vars). SMS will be simulated.');
        }
    }
    return smsInstance;
};

/**
 * Validate Ethiopian Phone Number (+251 format)
 */
exports.validateEthiopianPhone = (phone) => {
    const regex = /^\+251[1-9]\d{8}$/;
    return regex.test(phone);
};

/**
 * Send a generic SMS
 */
const sendSMS = async (to, message) => {
    if (process.env.NODE_ENV === 'development' || !process.env.AFRICASTALKING_API_KEY) {
        console.log(`📱 [SMS SIMULATION] To: ${to} | Msg: ${message}`);
        return { status: 'simulated' };
    }

    try {
        const sms = getSMS();
        if (!sms) {
            console.log(`📱 [SMS FALLBACK] To: ${to} | Msg: ${message}`);
            return { status: 'fallback' };
        }
        const options = {
            to: [to],
            message: message,
            from: process.env.AFRICASTALKING_SENDER_ID || 'LEGAL_ETH'
        };
        const response = await sms.send(options);
        console.log('✅ SMS Sent:', response);
        return response;
    } catch (err) {
        console.error('❌ SMS Failed:', err.message);
        return { status: 'failed', error: err.message };
    }
};

exports.sendAppointmentReminder = async (phone, name, dateTime, lawyerName) => {
    const date = new Date(dateTime).toLocaleString();
    const message = `Dear ${name}, this is a reminder for your legal consultation with ${lawyerName} scheduled for ${date}. Thank you for using AI Legal Platform.`;
    return await sendSMS(phone, message);
};

exports.sendApprovalNotification = async (phone, name, role) => {
    const message = `Congratulations ${name}! Your application as a ${role} has been APPROVED by the Administrator. You now have full access to the AI Legal Platform dashboard.`;
    return await sendSMS(phone, message);
};

exports.sendRejectionNotification = async (phone, name, reason) => {
    const message = `Hello ${name}, your application for the AI Legal Platform was not approved at this time. Reason: ${reason}. You may update your profile and try again.`;
    return await sendSMS(phone, message);
};

exports.checkSmsBalance = async () => {
    try {
        if (!africastalkingInstance) getSMS();
        return await africastalkingInstance?.APPLICATION?.fetchApplicationData();
    } catch (err) {
        return { status: 'unavailable' };
    }
};
