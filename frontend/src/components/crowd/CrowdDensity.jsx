import React from 'react';
import { useSocket } from '../../hooks/useSocket';

const CrowdDensity = () => {
    const { crowdData } = useSocket();

    const getGradient = (val) => {
        if(val >= 70) return 'from-red-500 to-red-600';
        if(val >= 40) return 'from-amber-400 to-amber-500';
        return 'from-emerald-400 to-emerald-500';
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Live Venue Crowd Density</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(crowdData).map(([zone, val]) => (
                    <div key={zone} className="border rounded p-3 bg-gray-50">
                        <div className="flex justify-between items-center mb-2">
                             <span className="font-bold text-sm text-gray-700">{zone}</span>
                             <span className="font-mono text-xs">{val}%</span>
                        </div>
                        <div className="h-2 w-full bg-gray-200 rounded overflow-hidden">
                            <div className={`h-full transition-all duration-1000 bg-gradient-to-r ${getGradient(val)}`} style={{width: `${val}%`}}></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default CrowdDensity;
