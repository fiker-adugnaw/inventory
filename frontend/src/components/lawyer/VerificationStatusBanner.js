import React from 'react';
import { FiAlertTriangle, FiCheckCircle, FiXCircle, FiClock, FiEye, FiAlertCircle } from 'react-icons/fi';

/**
 * VerificationStatusBanner
 * Shows context-aware verification status to the logged-in lawyer
 * 
 * Props:
 *   status           string   — verificationStatus from API
 *   rejectionReason  string   — reason if REJECTED
 *   suspensionReason string   — reason if SUSPENDED
 *   suspendedAt      Date     — when suspended
 *   onResubmit       func     — navigate to resubmit form
 *   onAppeal         func     — navigate to appeal form
 *   language         string   — 'english' | 'amharic'
 */
const VerificationStatusBanner = ({
    status,
    rejectionReason,
    suspensionReason,
    suspendedAt,
    onResubmit,
    onAppeal,
    language = 'english'
}) => {
    if (!status || status === 'VERIFIED') return null;

    const configs = {
        PENDING_VERIFICATION: {
            bg: 'linear-gradient(135deg, rgba(230,81,0,0.1), rgba(255,193,7,0.05))',
            border: '#E65100',
            icon: <FiClock size={22} color="#E65100" />,
            title: language === 'amharic' ? '⏳ ማረጋገጫ በመጠበቅ ላይ' : '⏳ Awaiting Verification',
            message: language === 'amharic'
                ? 'የእርስዎ መለያ በአስተዳዳሪ ማረጋገጫ ላይ ነው። አስተዳዳሪ በ48 ሰዓት ውስጥ ይመረምራል። ስራዎ ይጀምር ዝግጁ ይሁኑ!'
                : 'Your account is pending admin verification. An admin will review your application within 48 hours. Get ready to start serving clients!',
            actions: [],
            textColor: '#E65100'
        },
        UNDER_REVIEW: {
            bg: 'linear-gradient(135deg, rgba(21,101,192,0.1), rgba(30,136,229,0.05))',
            border: '#1565C0',
            icon: <FiEye size={22} color="#1565C0" />,
            title: language === 'amharic' ? '🔍 ሥር ግምገማ' : '🔍 Under Review',
            message: language === 'amharic'
                ? 'ማመልከቻዎ በአሁኑ ጊዜ በአስተዳዳሪ ቡድናችን ጥንቃቄ ይካሄዳል። ውጤቱ በ24 ሰዓት ውስጥ ይሳካልዎታል።'
                : 'Your application is being actively reviewed by our admin team. You will be notified of the outcome within 24 hours.',
            actions: [],
            textColor: '#1565C0'
        },
        REJECTED: {
            bg: 'linear-gradient(135deg, rgba(198,40,40,0.1), rgba(183,28,28,0.05))',
            border: '#C62828',
            icon: <FiXCircle size={22} color="#C62828" />,
            title: language === 'amharic' ? '❌ ማረጋገጫ አልተሳካም' : '❌ Verification Failed',
            message: language === 'amharic'
                ? `ማረጋገጫዎ ውድቅ ተደርጓል። ምክንያት: ${rejectionReason || 'ዝርዝሮቹን ይመልከቱ'}። ችግሮቹን ካስተካከሉ እንደገና ማስገባት ይችላሉ።`
                : `Your verification was rejected. Reason: ${rejectionReason || 'See admin notes'}. Please correct the identified issues and resubmit.`,
            actions: [{ label: language === 'amharic' ? 'ለማስገባት ይህን ይጫኑ' : 'Edit & Resubmit', onClick: onResubmit, style: { background: '#C62828' } }],
            textColor: '#C62828'
        },
        SUSPENDED: {
            bg: 'linear-gradient(135deg, rgba(136,14,79,0.12), rgba(136,14,79,0.05))',
            border: '#880E4F',
            icon: <FiAlertCircle size={22} color="#880E4F" />,
            title: language === 'amharic' ? '⛔ መለያዎ ታግዷል' : '⛔ Account Suspended',
            message: language === 'amharic'
                ? `የጠበቃ መለያዎ ታግዷል። ምክንያት: ${suspensionReason || 'ዝርዝሮት ለአስተዳዳሪ ያናግሩ'}። ለ30 ቀናት ውስጥ ይግባኝ ማቅረብ ይችላሉ።`
                : `Your account has been suspended. Reason: ${suspensionReason || 'Contact admin for details'}. You may submit an appeal within 30 days of suspension.`,
            actions: [{ label: language === 'amharic' ? 'ይግባኝ ማቅረብ' : 'Submit Appeal', onClick: onAppeal, style: { background: '#880E4F' } }],
            textColor: '#880E4F'
        },
        EXPIRED: {
            bg: 'linear-gradient(135deg, rgba(106,27,154,0.1), rgba(106,27,154,0.05))',
            border: '#6A1B9A',
            icon: <FiAlertTriangle size={22} color="#6A1B9A" />,
            title: language === 'amharic' ? '⚠️ ፈቃድዎ ጊዜው አልፎበታል' : '⚠️ License Expired',
            message: language === 'amharic'
                ? 'ፈቃድዎ ጊዜው አልፎበታል። ፕሮፋይልዎ ከህዝብ ማውጫ ተወስዷል። ፈቃድዎን ሲያድሱ ያሳውቁን።'
                : 'Your license has expired. Your profile has been removed from the public directory. Please renew your license and contact admin.',
            actions: [],
            textColor: '#6A1B9A'
        }
    };

    const cfg = configs[status];
    if (!cfg) return null;

    // Calculate days since suspension for SUSPENDED state
    const daysSinceSuspension = suspendedAt
        ? Math.floor((Date.now() - new Date(suspendedAt)) / (1000 * 60 * 60 * 24))
        : null;
    const appealDaysLeft = daysSinceSuspension !== null ? Math.max(0, 30 - daysSinceSuspension) : null;

    return (
        <div style={{
            background: cfg.bg,
            border: `1px solid ${cfg.border}40`,
            borderLeft: `4px solid ${cfg.border}`,
            borderRadius: 14,
            padding: '18px 22px',
            marginBottom: 24,
            display: 'flex',
            alignItems: 'flex-start',
            gap: 16,
            boxShadow: `0 4px 20px ${cfg.border}15`
        }}>
            {/* Icon */}
            <div style={{ flexShrink: 0, marginTop: 2 }}>{cfg.icon}</div>

            {/* Content */}
            <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 16, color: cfg.textColor, marginBottom: 4 }}>
                    {cfg.title}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: cfg.actions.length > 0 ? 14 : 0 }}>
                    {cfg.message}
                    {status === 'SUSPENDED' && appealDaysLeft !== null && (
                        <span style={{ fontWeight: 700, color: appealDaysLeft <= 7 ? '#C62828' : cfg.textColor }}>
                            {' '}({appealDaysLeft} days left to appeal)
                        </span>
                    )}
                </div>

                {/* Action Buttons */}
                {cfg.actions.length > 0 && (
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        {cfg.actions.map((action, i) => (
                            <button
                                key={i}
                                onClick={action.onClick}
                                style={{
                                    padding: '8px 20px',
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: 8,
                                    fontWeight: 700,
                                    fontSize: 13,
                                    cursor: 'pointer',
                                    ...action.style
                                }}
                            >
                                {action.label}
                            </button>
                        ))}
                        <button
                            onClick={() => window.location.href = 'mailto:support@legalaid.et'}
                            style={{ padding: '8px 20px', background: 'transparent', border: `1px solid ${cfg.border}`, borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: 'pointer', color: cfg.textColor }}
                        >
                            Contact Support
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default VerificationStatusBanner;
