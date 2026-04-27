import React from 'react';
import { FiMessageSquare, FiChevronRight } from 'react-icons/fi';

const MessagingPreview = () => {
    // Mock data
    const messages = [
        { id: 1, sender: 'Lawyer Tadesse', preview: 'The contract has been reviewed...', time: '2h ago', unread: true },
        { id: 2, sender: 'Support Node', preview: 'Pro-bono status update...', time: '1d ago', unread: false }
    ];

    return (
        <div className="glass-card p-6 border-neon-cyan/20">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-sm font-black text-white uppercase tracking-tight flex items-center">
                    <FiMessageSquare className="mr-2 text-neon-cyan" />
                    Comm Link
                </h2>
                <span className="bg-neon-red text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-neon-red shadow-lg animate-pulse">
                    1 New Link
                </span>
            </div>

            <div className="space-y-4">
                {messages.map(msg => (
                    <div key={msg.id} className="relative group cursor-pointer transition-all">
                        <div className={`p-4 rounded-2xl border transition-all ${
                            msg.unread 
                            ? 'bg-neon-cyan/5 border-neon-cyan/30 shadow-neon-cyan/5 shadow-inner' 
                            : 'bg-black/40 border-white/5 hover:border-white/20'
                        }`}>
                            <div className="flex justify-between items-start mb-1.5">
                                <h3 className={`text-[11px] font-black uppercase tracking-tight ${msg.unread ? 'text-white' : 'text-gray-500'}`}>
                                    {msg.sender}
                                </h3>
                                <span className="text-[9px] text-gray-700 font-black">{msg.time}</span>
                            </div>
                            <p className="text-[11px] text-silver-gray truncate pr-6 font-medium leading-relaxed italic">"{msg.preview}"</p>
                        </div>
                        {msg.unread && (
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-neon-cyan rounded-full shadow-[0_0_12px_#00FFFF]"></div>
                        )}
                    </div>
                ))}
            </div>

            <button className="w-full mt-8 py-3.5 flex items-center justify-center space-x-2 text-[9px] font-black text-gray-600 hover:text-white uppercase tracking-[0.2em] transition-all group">
                <span>Access Inbox</span>
                <FiChevronRight className="group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
    );
};

export default MessagingPreview;
