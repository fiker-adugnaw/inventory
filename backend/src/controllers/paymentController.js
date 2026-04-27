const Appointment = require('../models/Appointment');
const chapaService = require('../services/chapaService');
const features = require('../config/features');

exports.initializePayment = async (req, res) => {
    try {
        const { appointmentId } = req.body;
        const appointment = await Appointment.findById(appointmentId).populate('clientId');

        if (!appointment) return res.status(404).json({ status: 'error', message: 'Appointment not found' });
        if (appointment.clientId._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ status: 'error', message: 'Unauthorized' });
        }

        const tx_ref = chapaService.generateTxRef(req.user._id);
        
        const chapaResponse = await chapaService.initializeTransaction({
            amount: features.PREMIUM_CONSULTATION_FEE || 500,
            email: req.user.email,
            firstName: req.user.fullName.split(' ')[0],
            lastName: req.user.fullName.split(' ')[1] || 'User',
            tx_ref
        });

        // Link transaction ref to appointment
        appointment.paymentId = tx_ref;
        await appointment.save();

        res.status(200).json({ 
            status: 'success', 
            data: { checkout_url: chapaResponse.data.checkout_url, tx_ref } 
        });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.handleWebhook = async (req, res) => {
    try {
        // In production, ALWAYS verify signature
        if (!chapaService.verifyWebhookSignature(req)) {
            console.error('⚠️ Suspicious Webhook signature detected');
            // return res.status(401).send();
        }

        const { tx_ref, status } = req.body;

        if (status === 'success') {
            const appointment = await Appointment.findOne({ paymentId: tx_ref });
            if (appointment) {
                appointment.paymentStatus = 'PAID';
                appointment.status = 'CONFIRMED'; // Auto-confirm on payment
                await appointment.save();
                console.log(`💰 Payment successful for Tx: ${tx_ref}`);
            }
        }

        res.status(200).send('OK');
    } catch (err) {
        console.error('❌ Webhook processing error:', err.message);
        res.status(500).send();
    }
};

exports.getPaymentStatus = async (req, res) => {
    try {
        const { tx_ref } = req.params;
        const appointment = await Appointment.findOne({ paymentId: tx_ref });
        
        if (!appointment) return res.status(404).json({ status: 'error', message: 'Transaction not found' });

        res.status(200).json({ 
            status: 'success', 
            data: { 
                status: appointment.paymentStatus,
                isConfirmed: appointment.status === 'CONFIRMED'
            } 
        });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};
