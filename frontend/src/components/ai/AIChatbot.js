import React, { useState, useRef, useEffect } from 'react';
import { FiSend, FiLoader, FiAlertCircle, FiRefreshCw } from 'react-icons/fi';
import { useLanguage } from '../../hooks/useLanguage';

const AIChatbot = ({ onQuery }) => {
    const { language } = useLanguage();
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const t = {
        English: {
            placeholder: 'Ask a legal question in English or Amharic...',
            send: 'Send',
            disclaimer: 'Ethiopian law responses only. Not legal advice.',
            thinking: 'Thinking...',
            welcome: 'Hello! I am your AI Legal Assistant specializing in Ethiopian law. How can I help you today?'
        },
        Amharic: {
            placeholder: 'የህግ ጥያቄዎን ይጠይቁ...',
            send: 'ላክ',
            disclaimer: 'የኢትዮጵያ ህግ ምላሾች ብቻ። የህግ ምክር አይደለም።',
            thinking: 'እያሰብኩ ነው...',
            welcome: 'ሰላም! እኔ በኢትዮጵያ ህግ ላይ ያተኮረ የ AI ህግ ረዳትዎ ነኝ። ዛሬ እንዴት ልረዳዎ?'
        }
    };
    const lx = t[language] || t.English;

    useEffect(() => {
        setMessages([{ role: 'assistant', text: lx.welcome, id: 0 }]);
    }, [language]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;
        const userMsg = { role: 'user', text: input, id: Date.now() };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const result = await onQuery(input);
            const aiMsg = {
                role: 'assistant',
                text: typeof result === 'string' ? result : result.response,
                id: Date.now() + 1,
                warning: result.warning ? result.warning.message : null,
                jurisdiction: result.jurisdiction,
                disclaimer: result.disclaimer
            };
            setMessages(prev => [...prev, aiMsg]);
        } catch (err) {
            const errorMsg = err.response?.data?.message || err.message || 'Failed to get a response. Please try again.';
            setMessages(prev => [...prev, {
                role: 'error',
                text: errorMsg,
                id: Date.now() + 2
            }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const getBubbleStyle = (role) => ({
        alignSelf: role === 'user' ? 'flex-end' : 'flex-start',
        background: role === 'user' ? 'var(--electric-purple)' : 'rgba(255,255,255,0.03)',
        color: role === 'user' ? '#fff' : 'var(--silver-gray)',
        maxWidth: '80%',
        padding: '12px 18px',
        borderRadius: role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
        fontSize: '14px',
        lineHeight: '1.6',
        boxShadow: role === 'user' ? 'var(--purple-energy-field)' : '0 2px 10px rgba(0,0,0,0.2)',
        border: role === 'user' ? 'none' : '1px solid var(--border-color)',
        backdropFilter: 'blur(10px)'
    });

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border-color)' }}>
            {/* Header */}
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-color)', background: 'linear-gradient(135deg, var(--space-black), #1a1a1a)', color: '#fff' }}>
                <div style={{ fontWeight: 800, fontSize: 16, color: 'var(--neon-cyan)', textShadow: '0 0 10px var(--neon-cyan-glow)', textTransform: 'uppercase', letterSpacing: 1 }}>⚖️ AI Legal Assistant</div>
                <div style={{ fontSize: 11, opacity: 0.7, marginTop: 4, letterSpacing: 0.5 }}>{lx.disclaimer}</div>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {messages.map(msg => (
                    <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                        {msg.warning && (
                            <div style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 8, padding: '8px 12px', fontSize: 12, color: 'var(--warning-yellow)', marginBottom: 4, maxWidth: '75%' }}>
                                <FiAlertCircle style={{ marginRight: 6 }} />
                                {msg.warning}
                            </div>
                        )}
                        <div style={getBubbleStyle(msg.role === 'error' ? 'error' : msg.role)}>
                            {msg.role === 'error' && <FiAlertCircle style={{ marginRight: 6, color: 'var(--danger-red)' }} />}
                            {msg.text}
                        </div>
                        {msg.disclaimer && msg.role === 'assistant' && (
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, maxWidth: '75%', fontStyle: 'italic' }}>
                                {msg.disclaimer}
                            </div>
                        )}
                    </div>
                ))}
                {loading && (
                    <div style={{ alignSelf: 'flex-start', background: '#F1F5F9', padding: '12px 16px', borderRadius: '18px 18px 18px 4px', fontSize: 14, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 8 }}>
                        <FiLoader style={{ animation: 'spin 1s linear infinite' }} /> {lx.thinking}
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border-color)', background: 'var(--panel-bg)', display: 'flex', gap: 10 }}>
                <textarea
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={lx.placeholder}
                    rows={2}
                    style={{ flex: 1, resize: 'none', padding: '12px 16px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', color: 'white', fontFamily: 'inherit', fontSize: 14, outline: 'none', transition: '0.3s' }}
                    onFocus={e => e.target.style.borderColor = 'var(--neon-cyan)'}
                    onBlur={e => e.target.style.borderColor = 'var(--border-color)'}
                />
                <button
                    onClick={handleSend}
                    disabled={!input.trim() || loading}
                    className="btn btn-primary"
                    style={{ alignSelf: 'flex-end', padding: '12px 20px', opacity: (!input.trim() || loading) ? 0.3 : 1, boxShadow: input.trim() ? '0 0 15px var(--neon-cyan-glow)' : 'none' }}
                >
                    <FiSend />
                </button>
            </div>
        </div>
    );
};

export default AIChatbot;
