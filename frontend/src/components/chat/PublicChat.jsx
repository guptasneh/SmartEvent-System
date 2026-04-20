import React, { useState, useEffect, useRef } from 'react';
import { useSocket } from '../../hooks/useSocket';
import { useAuth } from '../../hooks/useAuth';
import api from '../../utils/api';

const PublicChat = () => {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState('');
    const { socket } = useSocket();
    const { user } = useAuth();
    const endRef = useRef(null);

    useEffect(() => {
        const load = async () => {
            try {
                const res = await api.get('/chat/public');
                setMessages(res.data);
            } catch(e) {}
        };
        load();
    }, []);

    useEffect(() => {
        if(socket) {
            socket.on('new-message', (msg) => {
                if(msg.teamId === null) {
                    setMessages(prev => [...prev, msg]);
                }
            });
            return () => {
               socket.off('new-message');
            }
        }
    }, [socket]);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMsg = async (e) => {
        e.preventDefault();
        if(!text.trim()) return;
        socket.emit('send-message', { senderId: user.id, text, teamId: 'public' });
        setText('');
    };

    return (
        <div className="flex flex-col h-[75vh] bg-white rounded-xl shadow border border-gray-100 overflow-hidden">
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
                {messages.map((m, i) => {
                    const isOwn = m.sender?._id === user?.id || m.sender === user?.id;
                    return (
                        <div key={i} className={`flex max-w-[70%] ${isOwn ? 'ml-auto flex-row-reverse' : ''}`}>
                            <div className={`p-3 rounded-xl shadow-sm text-sm ${isOwn ? 'bg-primary text-white rounded-tr-none' : 'bg-gray-200 text-gray-800 rounded-tl-none'}`}>
                                {!isOwn && <p className="text-xs font-bold mb-1 opacity-60 text-indigo-800">{m.sender?.name || 'Unknown'}</p>}
                                <p>{m.text}</p>
                            </div>
                        </div>
                    );
                })}
                <div ref={endRef} />
            </div>
            <form onSubmit={sendMsg} className="p-3 bg-white border-t flex space-x-2">
                <input 
                    type="text" value={text} onChange={e=>setText(e.target.value)}
                    className="flex-1 bg-gray-100 rounded-full px-4 outline-none border focus:border-primary transition"
                    placeholder="Message anyone..."
                />
                <button type="submit" className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-indigo-600 transition">
                   ➤
                </button>
            </form>
        </div>
    );
};
export default PublicChat;
