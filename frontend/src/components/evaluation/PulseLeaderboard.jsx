import React, { useEffect, useState } from 'react';
import api from '../../utils/api';

const PulseLeaderboard = () => {
    const [pulseData, setPulseData] = useState([]);

    useEffect(() => {
        const fetchPulse = async () => {
            try {
                const res = await api.get('/evaluation/pulse');
                setPulseData(res.data);
            } catch(e) { }
        };
        fetchPulse();
        // Refresh every minute
        const t = setInterval(fetchPulse, 60000);
        return () => clearInterval(t);
    }, []);

    const getColors = (tier) => {
        if(tier === 'top') return 'bg-success text-white shadow-success/30';
        if(tier === 'mid') return 'bg-primary text-white shadow-primary/30';
        return 'bg-gray-200 text-gray-700';
    };

    const getWidth = (tier) => {
        if(tier === 'top') return 'w-full';
        if(tier === 'mid') return 'w-2/3';
        return 'w-1/3';
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow border border-gray-100 col-span-2 relative overflow-hidden">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Live Pulse Leaderboard</h2>
            <div className="space-y-4 relative z-10">
                {pulseData.length === 0 && <p className="text-sm text-gray-500">No evaluations yet...</p>}
                
                {pulseData.map((d, i) => (
                    <div key={d.id} className="relative pt-1">
                        <div className="flex mb-1 items-center justify-between">
                            <div>
                                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-indigo-600 bg-indigo-200">
                                    Team #{d.rank}: {d.name}
                                </span>
                            </div>
                            <div className="text-right">
                                <span className={`text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full ${getColors(d.tier).replace('bg-','text-').replace('text-white','bg-opacity-20')}`}>
                                    {d.vague} Progress
                                </span>
                            </div>
                        </div>
                        <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-100">
                            <div style={{ width: getWidth(d.tier) === 'w-full' ? '100%' : getWidth(d.tier) === 'w-2/3' ? '66%' : '33%' }} className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-1000 ${getColors(d.tier)}`}></div>
                        </div>
                    </div>
                ))}
            </div>
            {/* Background design */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        </div>
    );
};

export default PulseLeaderboard;
