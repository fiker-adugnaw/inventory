import React from 'react';
import { FiCheck } from 'react-icons/fi';

const MessageBubble = ({ message, isMine }) => {
    return (
        <div className={`flex ${isMine ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
            <div className={`max-w-[70%] group ${isMine ? 'items-end' : 'items-start'} flex flex-col`}>
                <div className={`px-5 py-3 rounded-2xl text-sm font-medium leading-relaxed ${
                    isMine 
                    ? 'bg-electric-purple text-white rounded-br-none shadow-lg shadow-electric-purple/10' 
                    : 'bg-white/5 border border-white/10 text-silver-gray rounded-bl-none'
                }`}>
                    {message.content}
                </div>
                <div className={`flex items-center mt-1.5 px-1 space-x-2 text-[9px] font-black uppercase tracking-widest text-gray-600`}>
                    <span>{new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {isMine && (
                        <div className="flex items-center">
                            <FiCheck className={`${message.isRead ? 'text-neon-cyan' : 'text-gray-700'}`} />
                            {message.isRead && <FiCheck className="text-neon-cyan -ml-2" />}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MessageBubble;
