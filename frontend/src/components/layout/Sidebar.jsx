import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, Users, Map, Clock, MessageSquare, ShieldAlert, Star } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const Sidebar = () => {
    const { user } = useAuth();
    const [collapsed, setCollapsed] = useState(false);

    const LINKS = [
        { name: 'Dashboard', icon: <Home size={20}/>, path: '/' },
        ...(user?.role !== 'admin' ? [{ name: 'My Team', icon: <Users size={20} />, path: '/team' }] : []),
        { name: 'Venue Map', icon: <Map size={20}/>, path: '/map' },
        { name: 'Timetable', icon: <Clock size={20}/>, path: '/schedule' },
        { name: 'Evaluation Rubrics', icon: <Star size={20}/>, path: '/rubrics' },
        { name: 'Global Chat', icon: <MessageSquare size={20}/>, path: '/chat' },
        ...(user?.role === 'admin' ? [{ name: 'SOS Alerts', icon: <ShieldAlert size={20}/>, path: '/sos' }] : [])
    ];

    return (
        <aside className={`bg-sidebar text-white transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'} flex flex-col`}>
            <div className="h-16 flex items-center justify-between px-4 border-b border-gray-700">
                {!collapsed && <span className="font-bold text-xl text-primary">SmartEvent</span>}
                <button onClick={() => setCollapsed(!collapsed)} className="text-gray-300 hover:text-white">
                    ☰
                </button>
            </div>
            <nav className="flex-1 py-4 space-y-1">
                {LINKS.map(link => (
                    <Link key={link.name} to={link.path} className="flex items-center px-4 py-3 hover:bg-gray-800 transition">
                        <span className="text-gray-300">{link.icon}</span>
                        {!collapsed && <span className="ml-4">{link.name}</span>}
                    </Link>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
