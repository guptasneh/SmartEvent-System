import React, { useState } from 'react';
import api from '../../utils/api';
import { useAuth } from '../../hooks/useAuth';

const QuickFind = () => {
    const { user } = useAuth();
    const [target, setTarget] = useState('');
    const [route, setRoute] = useState([]);
    
    // Abstracting path translation logic for "I'm Lost" feature
    // Washrooms = Washroom1 or Washroom2
    // Canteen = Canteen
    const locations = {
        'Nearest Washroom': 'Washroom1',
        'Nearest Canteen': 'Canteen',
        'Help Desk': 'HelpDesk',
        'Rest Area': 'RestZone'
    };

    const findMe = async (destKey) => {
        setTarget(destKey);
        try {
            const actualDest = locations[destKey] || 'Entrance';
            const res = await api.get(`/map/route?from=${user.lastZone || 'Entrance'}&to=${actualDest}&avoidCrowd=false`);
            setRoute(res.data.path);
        } catch(e) {}
    };

    const getTurnText = () => {
        if(route.length <= 1) return `You are already at or near ${target}.`;
        let text = `Start at ${route[0]}.\n`;
        for(let i=1; i<route.length; i++) {
            if(i === route.length - 1) text += `You have arrived at ${route[i]}.`;
            else text += `Walk towards ${route[i]} -> `;
        }
        return text;
    };

    return (
        <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 shadow-sm">
            <h3 className="font-bold text-lg text-primary mb-2 flex items-center">
                <span className="mr-2">🧭</span> I'm Lost! Quick Find
            </h3>
            <p className="text-sm text-gray-600 mb-4">Click a destination and we'll guide you from your last known zone ({user?.lastZone}).</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
                {Object.keys(locations).map(loc => (
                    <button key={loc} onClick={() => findMe(loc)} className="bg-white border hover:border-primary text-gray-700 text-sm font-medium py-1 px-3 rounded-full transition">
                        {loc}
                    </button>
                ))}
            </div>

            {route.length > 0 && (
                <div className="bg-white p-4 rounded-lg shadow-inner text-sm border-l-4 border-primary text-gray-800 whitespace-pre-wrap">
                    {getTurnText()}
                </div>
            )}
        </div>
    );
};
export default QuickFind;
