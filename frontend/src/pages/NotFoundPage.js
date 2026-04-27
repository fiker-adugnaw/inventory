import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { FiHome } from 'react-icons/fi';

const NotFoundPage = () => {
    const { language } = useLanguage();

    return (
        <div className="not-found-page">
            <div className="not-found-content">
                <div className="not-found-icon">404</div>
                <h1 className="not-found-title">
                    {language === 'amharic' ? 'ገጽ አልተገኘም' : 'Page Not Found'}
                </h1>
                <p className="not-found-text">
                    {language === 'amharic'
                        ? 'የሚፈልጉት ገጽ አልተገኘም ወይም ተወግዷል።'
                        : 'The page you are looking for does not exist or has been moved.'}
                </p>
                <Link to="/dashboard" className="btn-home">
                    <FiHome />
                    <span>{language === 'amharic' ? 'ወደ ዳሽቦርድ ይመለሱ' : 'Back to Dashboard'}</span>
                </Link>
            </div>
        </div>
    );
};

export default NotFoundPage;
