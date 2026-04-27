import React, { useState } from 'react';
import clientService from '../../services/clientService';
import { FiSend, FiCpu, FiAlertCircle, FiMessageSquare } from 'react-icons/fi';

const AILegalGuidance = () => {
    const [query, setQuery] = useState('');
    const [chat, setChat] = useState([]);
    const [loading, setLoading] = useState(false);
    const [lang, setLang] = useState('ENGLISH');

    const handleSend = async () => {
        if (!query.trim()) return;
        const userMsg = { role: 'user', content: query };
        setChat([...chat, userMsg]);
        setQuery('');
        setLoading(true);

        try {
            const res = await clientService.askAI(query, lang);
            setChat(prev => [...prev, { role: 'ai', content: res.data.response }]);
        } catch (err) {
            setChat(prev => [...prev, { role: 'ai', content: 'System Error. Please try again later.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card bg-[var(--bg-secondary)] flex flex-col h-[600px] border-[var(--border-color)] overflow-hidden shadow-[var(--card-shadow)]">
            {/* Header */}
            <div className="p-6 border-b border-[var(--border-color)] flex items-center justify-between bg-[var(--bg-primary)]/50">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-ethiopia-green/10 rounded-xl flex items-center justify-center text-ethiopia-green border border-ethiopia-green/20">
                        <FiCpu size={20} />
                    </div>
                    <div>
                        <h2 className="text-sm font-black text-[var(--text-primary)] uppercase tracking-tight">Legal AI Engine</h2>
                        <div className="flex items-center space-x-1">
                            <span className="w-1.5 h-1.5 bg-ethiopia-green rounded-full animate-pulse"></span>
                            <span className="text-[9px] text-ethiopia-green font-black uppercase tracking-widest">Active Connection</span>
                        </div>
                    </div>
                </div>
                
                <div className="flex bg-[var(--bg-primary)] p-1 rounded-lg border border-[var(--border-color)]">
                    {['ENGLISH', 'AMHARIC'].map(l => (
                        <button 
                            key={l}
                            onClick={() => setLang(l)}
                            className={`px-3 py-1 text-[9px] font-black uppercase rounded-md transition-all ${
                                lang === l ? 'bg-ethiopia-green text-white shadow-md' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                        >
                            {l.slice(0, 2)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar bg-[var(--bg-primary)]/20">
                <div className="bg-ethiopia-yellow/5 border border-ethiopia-yellow/20 p-4 rounded-2xl flex items-start space-x-3">
                    <FiAlertCircle className="text-ethiopia-yellow mt-0.5 shrink-0" size={14} />
                    <p className="text-[10px] text-[var(--text-secondary)] font-black leading-relaxed uppercase tracking-tighter">
                        DISCLAIMER: SYSTEM PROVIDES GENERAL INFORMATION ON ETHIOPIAN LAW. NOT A SUBSTITUTE FOR COUNSEL.
                    </p>
                </div>

                {chat.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
                        <div className={`max-w-[85%] p-4 rounded-2xl text-xs font-medium leading-relaxed ${
                            msg.role === 'user' 
                            ? 'bg-ethiopia-green text-white rounded-br-none shadow-lg' 
                            : 'bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] rounded-bl-none shadow-sm'
                        }`}>
                            {msg.content}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex items-center space-x-2 text-ethiopia-green text-[9px] animate-pulse font-black uppercase tracking-[0.2em] px-4">
                        <FiCpu className="animate-spin" /> <span>Synthesizing Legal Data...</span>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-[var(--bg-secondary)] border-t border-[var(--border-color)]">
                <div className="relative">
                    <input 
                        type="text" 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Inquire about procedures, codes, or prep..."
                        className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl py-4 pl-6 pr-14 text-xs text-[var(--text-primary)] outline-none focus:border-ethiopia-green transition-all placeholder:text-[var(--text-secondary)]"
                    />
                    <button 
                        onClick={handleSend}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-ethiopia-green rounded-xl flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-all shadow-lg shadow-ethiopia-green/20"
                    >
                        <FiSend />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AILegalGuidance;
