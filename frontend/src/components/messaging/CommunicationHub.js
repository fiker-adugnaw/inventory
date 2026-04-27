import React, { useState, useEffect, useRef } from 'react';
import api from '../../services/api';
import socket from '../../socket';
import { FiSend, FiPaperclip, FiSearch, FiMoreVertical, FiCheck, FiUser } from 'react-icons/fi';
import ConversationList from './ConversationList';
import MessageBubble from './MessageBubble';
import { toast } from 'react-toastify';

const CommunicationHub = () => {
    const [conversations, setConversations] = useState([]);
    const [activeUser, setActiveUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [remoteTyping, setRemoteTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        const fetchConversations = async () => {
            try {
                const res = await api.get('/messages/conversations');
                setConversations(res.data.data.conversations);
            } catch (err) {
                toast.error('Neural comms sync failed');
            }
        };
        fetchConversations();

        // Socket listeners
        socket.connect();
        socket.on('new_message', (msg) => {
            if (activeUser && (msg.senderId === activeUser._id || msg.receiverId === activeUser._id)) {
                setMessages(prev => [...prev, msg]);
            }
            fetchConversations();
        });

        socket.on('typing_status', (data) => {
            if (activeUser && data.senderId === activeUser._id) {
                setRemoteTyping(data.isTyping);
            }
        });

        return () => {
            socket.off('new_message');
            socket.off('typing_status');
            socket.disconnect();
        };
    }, [activeUser]);

    useEffect(scrollToBottom, [messages, remoteTyping]);

    const selectConversation = async (user) => {
        setActiveUser(user);
        try {
            const res = await api.get(`/messages/${user._id}`);
            setMessages(res.data.data.messages);
            await api.put(`/messages/${user._id}/read`);
        } catch (err) {
            toast.error('Failed to load message history');
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !activeUser) return;

        try {
            const res = await api.post('/messages', {
                receiverId: activeUser._id,
                content: newMessage
            });
            setMessages(prev => [...prev, res.data.data.message]);
            setNewMessage('');
            socket.emit('stop_typing', { receiverId: activeUser._id });
        } catch (err) {
            toast.error('Message failed to transmit');
        }
    };

    const handleTyping = (e) => {
        setNewMessage(e.target.value);
        if (!isTyping && activeUser) {
            setIsTyping(true);
            socket.emit('typing', { receiverId: activeUser._id });
            setTimeout(() => {
                setIsTyping(false);
                socket.emit('stop_typing', { receiverId: activeUser._id });
            }, 3000);
        }
    };

    return (
        <div className="flex h-[calc(100vh-120px)] glass-card overflow-hidden border-white/5">
            {/* Sidebar: Conversations */}
            <div className="w-80 border-r border-white/5 flex flex-col bg-black/20">
                <div className="p-6">
                    <h2 className="text-sm font-black text-white uppercase tracking-widest mb-4">Secure Channels</h2>
                    <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
                        <input 
                            type="text" 
                            placeholder="Search identities..." 
                            className="w-full bg-black/40 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs text-white outline-none focus:border-neon-cyan transition-all"
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    <ConversationList 
                        conversations={conversations} 
                        activeUser={activeUser} 
                        onSelect={selectConversation} 
                    />
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col bg-black/40">
                {activeUser ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/20">
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center text-neon-cyan">
                                    <FiUser />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black text-white uppercase tracking-tight">{activeUser.fullName}</h3>
                                    <p className="text-[9px] text-neon-cyan font-bold uppercase tracking-widest">
                                        {remoteTyping ? 'Transmitting data...' : activeUser.role}
                                    </p>
                                </div>
                            </div>
                            <button className="text-gray-600 hover:text-white transition-all"><FiMoreVertical /></button>
                        </div>

                        {/* Messages List */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {messages.map((msg) => (
                                <MessageBubble key={msg._id} message={msg} isMine={msg.senderId === activeUser._id ? false : true} />
                            ))}
                            {remoteTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white/5 px-4 py-2 rounded-2xl rounded-bl-none animate-pulse text-[10px] text-gray-500 font-bold uppercase italic">
                                        Agent is typing...
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleSend} className="p-6 bg-black/20 border-t border-white/5">
                            <div className="flex items-center space-x-4">
                                <button type="button" className="text-gray-600 hover:text-neon-cyan transition-all"><FiPaperclip size={20} /></button>
                                <input 
                                    type="text" 
                                    value={newMessage}
                                    onChange={handleTyping}
                                    placeholder="Type encrypted message..."
                                    className="flex-1 bg-black/40 border border-white/10 rounded-2xl px-6 py-3 text-sm text-white outline-none focus:border-neon-cyan transition-all"
                                />
                                <button 
                                    type="submit"
                                    className="w-12 h-12 bg-neon-cyan text-black rounded-2xl flex items-center justify-center shadow-lg shadow-neon-cyan/20 hover:scale-105 active:scale-95 transition-all"
                                >
                                    <FiSend size={18} />
                                </button>
                            </div>
                        </form>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-20">
                        <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-700 mb-6">
                            <FiSend size={40} />
                        </div>
                        <h2 className="text-xl font-black text-white uppercase tracking-widest mb-2">Initialize Comm-Link</h2>
                        <p className="text-xs text-gray-600 font-medium max-w-sm">Select a verified legal practitioner or client from the sidebar to establish a secure end-to-end encrypted channel.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CommunicationHub;
