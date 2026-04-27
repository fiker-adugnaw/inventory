import React from 'react';

const ConversationList = ({ conversations, activeUser, onSelect }) => {
    return (
        <div className="divide-y divide-white/5">
            {conversations.length === 0 ? (
                <div className="p-10 text-center">
                    <p className="text-[10px] text-gray-700 font-black uppercase tracking-widest italic">No active neural links</p>
                </div>
            ) : (
                conversations.map((conv) => (
                    <button 
                        key={conv.otherUser._id}
                        onClick={() => onSelect(conv.otherUser)}
                        className={`w-full p-6 text-left transition-all hover:bg-white/5 flex items-center space-x-4 ${
                            activeUser?._id === conv.otherUser._id ? 'bg-white/5' : ''
                        }`}
                    >
                        <div className="relative">
                            <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-silver-gray font-black uppercase text-xl ${
                                activeUser?._id === conv.otherUser._id ? 'border-neon-cyan text-neon-cyan shadow-neon-cyan/20 shadow-lg' : ''
                            }`}>
                                {conv.otherUser.fullName[0]}
                            </div>
                            {conv.unreadCount > 0 && (
                                <div className="absolute -top-1 -right-1 w-5 h-5 bg-neon-cyan text-black text-[10px] font-black rounded-full flex items-center justify-center border-2 border-black">
                                    {conv.unreadCount}
                                </div>
                            )}
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                                <h3 className="text-xs font-black text-white uppercase tracking-tight truncate">
                                    {conv.otherUser.fullName}
                                </h3>
                                <span className="text-[9px] text-gray-700 font-bold uppercase">
                                    {new Date(conv.lastMessage.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                                </span>
                            </div>
                            <div className="flex items-center justify-between">
                                <p className={`text-[10px] truncate ${conv.unreadCount > 0 ? 'text-silver-gray font-bold' : 'text-gray-600 font-medium'}`}>
                                    {conv.lastMessage.content}
                                </p>
                                <div className="text-[8px] font-black uppercase tracking-widest text-neon-cyan/60 ml-2 border border-neon-cyan/20 px-1.5 rounded">
                                    {conv.otherUser.role.split('_')[0]}
                                </div>
                            </div>
                        </div>
                    </button>
                ))
            )}
        </div>
    );
};

export default ConversationList;
