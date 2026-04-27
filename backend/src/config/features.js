module.exports = {
  // Real-time notifications logic
  USE_SOCKET_IO: process.env.USE_SOCKET_IO === 'true' || true,
  FALLBACK_TO_POLLING: true, // If socket fails, app will fall back to polling intervals
  POLLING_INTERVAL_MS: 5000, 

  // Payment Tiering (FR22 integration)
  // Options: 'premium_only', 'all_appointments', 'free_only'
  PAYMENT_MODE: process.env.PAYMENT_MODE || 'premium_only', 
  PREMIUM_CONSULTATION_FEE: 500, // ETB (Ethiopian Birr)
  FREE_CONSULTATION_LIMIT: 3, // Per month for Clients

  // Document Management
  MAX_VERSION_HISTORY: 5,
  ALLOW_PUBLIC_LINKS: false, // For legal security, all links require authentication

  // SMS Notifications
  SMS_REMINDER_LEAD_TIME_MIN: 30, // Minutes before appointment to send SMS
};
