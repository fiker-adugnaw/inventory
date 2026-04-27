import { useTranslation as useI18n } from 'react-i18next';

/**
 * Custom hook to simplify translation usage and language switching
 */
const useTranslation = () => {
    const { t, i18n } = useI18n();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        localStorage.setItem('i18nextLng', lng);
    };

    const currentLanguage = i18n.language || 'en';

    return {
        t,
        i18n,
        changeLanguage,
        currentLanguage,
        isAmharic: currentLanguage === 'am',
        isEnglish: currentLanguage === 'en'
    };
};

export default useTranslation;
