import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const Timetable = () => {
    const [events, setEvents] = useState([]);
    const [currentTime] = useState(new Date().getHours()); // simplified for demo
    
    useEffect(() => {
        const load = async () => {
            try {
                const res = await api.get('/timetable');
                setEvents(res.data);
            } catch(e) {}
        };
        load();
    }, []);

    const getTypeColor = (type) => {
        if(type === 'meal') return 'bg-amber-100 text-amber-800 border-amber-200';
        if(type === 'hack') return 'bg-emerald-100 text-emerald-800 border-emerald-200';
        return 'bg-blue-100 text-blue-800 border-blue-200';
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">Event Schedule</h2>
            <div className="relative border-l-2 border-primary ml-3 space-y-8 pb-4">
                {events.map((ev, i) => (
                    <div key={i} className="relative pl-6">
                        {/* Timeline Dot */}
                        <div className="absolute w-4 h-4 rounded-full bg-primary -left-[9px] top-1 border-4 border-white"></div>
                        
                        <div className="bg-gray-50 border p-4 rounded-xl shadow-sm hover:shadow transition relative">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-bold text-lg text-gray-800">{ev.title}</h3>
                                <span className={`text-xs font-bold px-2 py-1 rounded-full border ${getTypeColor(ev.type)}`}>
                                   {ev.time}
                                </span>
                            </div>
                            <p className="text-gray-600 text-sm">{ev.description}</p>
                        </div>
                    </div>
                ))}
                {events.length === 0 && <p className="pl-6 text-gray-500">No events scheduled.</p>}
            </div>
        </div>
    );
};
export default Timetable;
