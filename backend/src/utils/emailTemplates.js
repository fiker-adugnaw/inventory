const approvalEmailTemplate = (userName) => ({
    subject: 'Account Approved - AI Legal Assistance Platform',
    html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee;">
            <h2 style="color: #2E8B57;">Congratulations, ${userName}!</h2>
            <p>Your account has been approved by our administration team.</p>
            <p>You can now log in and access all features of the AI-Enabled Legal Assistance Platform.</p>
            <a href="${process.env.FRONTEND_URL}/login" style="display: inline-block; padding: 10px 20px; background-color: #2E8B57; color: white; text-decoration: none; border-radius: 5px; margin-top: 20px;">Log In Now</a>
            <p style="margin-top: 30px; font-size: 0.8em; color: #777;">Thank you for joining our legal aid community.</p>
        </div>
    `
});

const rejectionEmailTemplate = (userName, reason) => ({
    subject: 'Application Update - AI Legal Assistance Platform',
    html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee;">
            <h2 style="color: #DC143C;">Application Status Update</h2>
            <p>Hello ${userName},</p>
            <p>We have reviewed your application for the AI Legal Assistance Platform.</p>
            <p>Unfortunately, your application was not approved at this time for the following reason:</p>
            <div style="background-color: #f8d7da; border-left: 4px solid #DC143C; padding: 15px; margin: 20px 0;">
                <strong>Reason:</strong> ${reason}
            </div>
            <p>If you believe this is an error or would like to provide more information, please contact our support team at <a href="mailto:support@legalplatform.et">support@legalplatform.et</a>.</p>
            <p style="margin-top: 30px; font-size: 0.8em; color: #777;">Best regards,<br>The Administration Team</p>
        </div>
    `
});

module.exports = {
    approvalEmailTemplate,
    rejectionEmailTemplate
};
