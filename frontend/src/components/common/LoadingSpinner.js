import React from 'react';

const LoadingSpinner = ({ size = 'md', color = 'ethiopia-green' }) => {
    const sizeClasses = {
        sm: 'w-6 h-6 border-2',
        md: 'w-10 h-10 border-4',
        lg: 'w-16 h-16 border-4',
    };

    return (
        <div className="flex items-center justify-center p-4">
            <div
                className={`${sizeClasses[size]} border-t-transparent border-${color} rounded-full animate-spin`}
                style={{ borderColor: color === 'ethiopia-green' ? '#2E8B57' : undefined, borderTopColor: 'transparent' }}
            ></div>
        </div>
    );
};

export default LoadingSpinner;
