import React, { createContext, useState, useEffect } from 'react';
import i18n from '../i18n';
import { useTranslation } from 'react-i18next';

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const { t } = useTranslation();
    const [language, setLanguageState] = useState(
        localStorage.getItem('language') || 'English'
    );

    // Initial sync
    useEffect(() => {
        const langCode = language === 'Amharic' ? 'am' : 'en';
        i18n.changeLanguage(langCode);
    }, []);

    const setLanguage = (lang) => {
        setLanguageState(lang);
        localStorage.setItem('language', lang);
        const langCode = lang === 'Amharic' ? 'am' : 'en';
        i18n.changeLanguage(langCode);
    };

    const toggleLanguage = () => {
        const newLang = language === 'English' ? 'Amharic' : 'English';
        setLanguage(newLang);
    };

    // Keep compatibility for manual t(eng, amh) but prioritize i18n keys
    const translate = (key, options) => {
        if (typeof key === 'string' && key.includes('.')) {
            return t(key, options);
        }
        return language === 'Amharic' ? (options || key) : key;
    };

    const value = {
        language,
        setLanguage,
        toggleLanguage,
        t: translate
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};
