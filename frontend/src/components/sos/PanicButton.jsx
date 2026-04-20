import React, { useState } from 'react';
import { useSocket } from '../../hooks/useSocket';
import { useAuth } from '../../hooks/useAuth';
import api from '../../utils/api';

const PanicButton = () => {
    const [loading, setLoading] = useState(false);
    const { socket } = useSocket();
    const { user } = useAuth();
    
    // In a real scenario we use user.sosActive to toggle button state but we'll allow trigger here easily.
    const handleSOS = async () => {
        if(window.confirm('Are you in an emergency? This will immediately alert all admins.')) {
            setLoading(true);
            try {
                const res = await api.post('/sos/trigger');
                socket.emit('trigger-sos', { userId: user.id, location: user.lastZone, timestamp: new Date() });
                alert('Help is on the way!');
            } catch (err) {
                console.error(err);
                alert('SOS request failed. Please find someone nearby.');
            }
            setLoading(false);
        }
    };

    return (
        <button 
           onClick={handleSOS} 
           disabled={loading}
           title="Emergency SOS"
           className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center animate-pulse shadow-lg hover:bg-red-600 transition disabled:opacity-50"
        >
            <span className="text-white font-bold text-xs uppercase tracking-tighter">SOS</span>
        </button>
    );
};
export default PanicButton;
