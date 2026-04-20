import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import api from '../../utils/api';

const Chatbot = () => {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [chat, setChat] = useState([{ sender: 'bot', text: 'Hi! Ask me anything about the hackathon (e.g. WiFi, lunch, prizes).' }]);

    const handleSend = async (e) => {
        e.preventDefault();
        if(!query.trim()) return;
        setChat(prev => [...prev, { sender: 'user', text: query }]);
        
        try {
            const res = await api.post('/chatbot/ask', { question: query });
            setChat(prev => [...prev, { sender: 'bot', text: res.data.answer }]);
        } catch(err) {
            setChat(prev => [...prev, { sender: 'bot', text: 'Error reaching server.' }]);
        }
        setQuery('');
    };

    return (
        <>
            {!open && (
                <button 
                  onClick={() => setOpen(true)}
                  className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition z-50">
                    <MessageCircle size={28} />
                </button>
            )}

            {open && (
                <div className="fixed bottom-6 right-6 w-80 bg-white rounded-xl shadow-2xl flex flex-col overflow-hidden z-50 border border-gray-200">
                    <div className="bg-primary text-white p-4 flex items-center justify-between">
                        <h4 className="font-bold">Event Assistant</h4>
                        <button onClick={() => setOpen(false)}><X size={20}/></button>
                    </div>
                    
                    <div className="flex-1 p-4 h-64 overflow-y-auto bg-gray-50 flex flex-col space-y-3">
                        {chat.map((m, i) => (
                            <div key={i} className={`max-w-[80%] p-2 rounded-lg text-sm ${m.sender === 'user' ? 'bg-primary text-white self-end rounded-br-none' : 'bg-gray-200 text-gray-800 self-start rounded-bl-none'}`}>
                                {m.text}
                            </div>
                        ))}
                    </div>

                    <form onSubmit={handleSend} className="p-3 border-t bg-white flex">
                        <input 
                            type="text" 
                            className="flex-1 outline-none text-sm p-2 bg-gray-100 rounded-l"
                            placeholder="Type a message..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        <button type="submit" className="bg-primary text-white px-3 text-sm font-bold rounded-r">
                            Send
                        </button>
                    </form>
                </div>
            )}
        </>
    );
};
export default Chatbot;
