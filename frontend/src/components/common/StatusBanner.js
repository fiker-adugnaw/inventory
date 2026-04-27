import React from 'react';
import { FiAlertTriangle, FiClock, FiXCircle } from 'react-icons/fi';

const StatusBanner = ({ status, reason }) => {
    if (status === 'ACTIVE' || !status) return null;

    const config = {
        PENDING: {
            icon: <FiClock className="animate-pulse" />,
            bgColor: 'bg-neon-cyan/10',
            borderColor: 'border-neon-cyan/30',
            textColor: 'text-neon-cyan',
            title: 'Account In Verification Queue',
            message: 'Your professional profile is being analyzed by administrative protocols. System access is restricted.'
        },
        REJECTED: {
            icon: <FiXCircle />,
            bgColor: 'bg-neon-red/10',
            borderColor: 'border-neon-red/30',
            textColor: 'text-neon-red',
            title: 'Protocol Rejection',
            message: `Neural Audit Failed: ${reason || 'Incomplete credential nodes detected.'}`
        },
        SUSPENDED: {
            icon: <FiAlertTriangle />,
            bgColor: 'bg-gray-900/80',
            borderColor: 'border-white/10',
            textColor: 'text-gray-400',
            title: 'Link Severed',
            message: 'Your account link has been terminated by administrator intervention. Contact Support.'
        }
    };

    const style = config[status];

    return (
        <div className={`${style.bgColor} ${style.borderColor} ${style.textColor} border-2 rounded-3xl p-8 flex items-start space-x-6 mb-10 shadow-2xl backdrop-blur-xl animate-in zoom-in-95 duration-500`}>
            <div className="text-3xl mt-1">{style.icon}</div>
            <div>
                <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-2">{style.title}</h4>
                <p className="text-xs opacity-80 leading-relaxed font-black uppercase tracking-tight">{style.message}</p>
            </div>
        </div>
    );
};

export default StatusBanner;
