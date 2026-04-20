import React from 'react';
import PublicChat from '../components/chat/PublicChat';

const GlobalChatPage = () => {
    return (
        <div className="space-y-6">
             <h1 className="text-2xl font-bold text-gray-800 border-b pb-2">Global Chat</h1>
             <PublicChat />
        </div>
    );
};
export default GlobalChatPage;
