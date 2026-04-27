import React, { useState, useEffect } from 'react';

const LanguageToggle = () => {
    const [lang, setLang] = useState(localStorage.getItem('language') || 'ENGLISH');

    useEffect(() => {
        localStorage.setItem('language', lang);
        // Dispatch custom event for other components to listen
        window.dispatchEvent(new CustomEvent('languageChange', { detail: lang }));
    }, [lang]);

    return (
        <div className="flex bg-black/20 p-1 rounded-xl border border-white/5">
            <button 
                onClick={() => setLang('ENGLISH')}
                className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${
                    lang === 'ENGLISH' ? 'bg-ethiopia-green text-white' : 'text-gray-500 hover:text-white'
                }`}
            >
                EN
            </button>
            <button 
                onClick={() => setLang('AMHARIC')}
                className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${
                    lang === 'AMHARIC' ? 'bg-ethiopia-green text-white' : 'text-gray-500 hover:text-white'
                }`}
            >
                አማ
            </button>
        </div>
    );
};

export default LanguageToggle;
