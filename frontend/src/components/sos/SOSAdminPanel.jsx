import React, { useEffect, useState } from 'react';
import api from '../../utils/api';

const SOSAdminPanel = () => {
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {
        const fetchSOS = async () => {
            try {
                const res = await api.get('/sos');
                setAlerts(res.data);
            } catch(e) {}
        };
        fetchSOS();
        const t = setInterval(fetchSOS, 5000);
        return () => clearInterval(t);
    }, []);

    const processSOS = async (id, action) => {
        try {
            await api.post(`/sos/${id}/${action}`);
            // Let the interval catch it up
        } catch(e) {}
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow border border-red-100 col-span-2">
            <h2 className="text-2xl font-bold text-red-600 mb-4 flex items-center">
                <span className="mr-2">🚨</span> Active SOS Emergency Alerts
            </h2>
            
            <div className="space-y-3">
                {alerts.filter(a => a.status !== 'resolved').length === 0 && (
                    <p className="text-gray-500 font-medium bg-gray-50 p-4 rounded text-center">No active emergencies. Systems nominal.</p>
                )}
                {alerts.filter(a => a.status !== 'resolved').map(a => (
                    <div key={a._id} className={`p-4 rounded-lg border-l-4 shadow-sm flex items-center justify-between ${a.status === 'active' ? 'border-red-500 bg-red-50' : 'border-amber-500 bg-amber-50'}`}>
                        <div>
                            <p className="font-bold text-gray-800">{a.userId?.name || 'Unknown User'} <span className="opacity-50 text-sm">({a.userId?.email || ''})</span></p>
                            <p className="text-sm text-gray-600">Location: <strong className="text-gray-900">{a.location}</strong></p>
                            <p className="text-xs text-gray-400 mt-1">{new Date(a.timestamp).toLocaleTimeString()}</p>
                        </div>
                        <div className="space-x-2">
                            {a.status === 'active' && (
                                <button onClick={() => processSOS(a._id, 'acknowledge')} className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 text-sm font-bold rounded shadow transition">
                                    Acknowledge
                                </button>
                            )}
                            <button onClick={() => processSOS(a._id, 'resolve')} className="bg-success hover:bg-emerald-600 text-white px-3 py-1 text-sm font-bold rounded shadow transition">
                                Resolve
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default SOSAdminPanel;
