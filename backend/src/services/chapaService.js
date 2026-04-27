const axios = require('axios');
const crypto = require('crypto');

const CHAPA_URL = 'https://api.chapa.co/v1/transaction/initialize';
const CHAPA_SECRET_KEY = process.env.CHAPA_SECRET_KEY;

exports.initializeTransaction = async (data) => {
    try {
        const response = await axios.post(CHAPA_URL, {
            amount: data.amount,
            currency: 'ETB',
            email: data.email,
            first_name: data.firstName,
            last_name: data.lastName,
            tx_ref: data.tx_ref,
            callback_url: process.env.CHAPA_CALLBACK_URL,
            "customization[title]": "AI Legal Consultation",
            "customization[description]": "Secure legal session payment"
        }, {
            headers: {
                Authorization: `Bearer ${CHAPA_SECRET_KEY}`
            }
        });
        return response.data;
    } catch (err) {
        console.error('❌ Chapa Init Error:', err.response?.data || err.message);
        throw new Error('Payment initialization failed');
    }
};

exports.verifyWebhookSignature = (req) => {
    const secret = process.env.CHAPA_WEBHOOK_SECRET;
    const hash = crypto.createHmac('sha256', secret)
        .update(JSON.stringify(req.body))
        .digest('hex');
    
    return hash === req.headers['x-chapa-signature'];
};

exports.generateTxRef = (userId) => {
    return `TX-${userId}-${Date.now()}`;
};
