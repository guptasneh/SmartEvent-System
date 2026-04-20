import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import PulseLeaderboard from '../evaluation/PulseLeaderboard';
import SOSAdminPanel from '../sos/SOSAdminPanel';
import SystemSettings from './SystemSettings';
import TeamChat from '../chat/TeamChat';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ totalTeams: 0, checkedIn: 0, activeSOS: 0 });
    const [teams, setTeams] = useState([]);
    const [selectedTeamId, setSelectedTeamId] = useState('');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const teamsRes = await api.get('/teams');
                const usersRes = await api.get('/auth/users');
                const sosRes = await api.get('/sos');
                
                setTeams(teamsRes.data);
                
                setStats({
                    totalTeams: teamsRes.data.length,
                    checkedIn: usersRes.data.filter(u => u.checkedIn).length,
                    activeSOS: sosRes.data.filter(s => s.status === 'active').length
                });
            } catch(err) {
                console.error(err);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800 border-b pb-2">Admin Command Center</h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow border border-gray-100 flex items-center justify-between">
                   <div>
                       <p className="text-sm text-gray-500 font-medium">Total Teams</p>
                       <p className="text-3xl font-bold text-primary">{stats.totalTeams}</p>
                   </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow border border-gray-100 flex items-center justify-between">
                   <div>
                       <p className="text-sm text-gray-500 font-medium">Checked In</p>
                       <p className="text-3xl font-bold text-success">{stats.checkedIn}</p>
                   </div>
                </div>
                <div className="bg-red-50 p-6 rounded-xl shadow border border-red-100 flex items-center justify-between">
                   <div>
                       <p className="text-sm text-red-600 font-medium">Active SOS Alerts</p>
                       <p className="text-3xl font-bold text-red-700">{stats.activeSOS}</p>
                   </div>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">
                 <div className="xl:col-span-2 space-y-6">
                     <PulseLeaderboard />
                     <SOSAdminPanel />
                 </div>
                 
                 <div className="space-y-6 flex flex-col">
                     <div className="h-auto relative z-20">
                         <SystemSettings />
                     </div>
                     
                     <div className="bg-white p-6 rounded-xl shadow border border-gray-100 flex-1 flex flex-col">
                         <h2 className="text-xl font-bold text-gray-800 mb-4">Command Team Chat</h2>
                         <select 
                             className="w-full border rounded p-2 mb-4 bg-gray-50 text-sm focus:ring-primary outline-none"
                             value={selectedTeamId}
                             onChange={(e) => setSelectedTeamId(e.target.value)}
                         >
                             <option value="">-- Connect to a Team Protocol --</option>
                             {teams.map(t => (
                                 <option key={t._id} value={t._id}>{t.name} (T-{t.tableNumber || '?'})</option>
                             ))}
                         </select>
                         
                         <div className="flex-1 -mx-2">
                             {selectedTeamId ? (
                                 <TeamChat teamId={selectedTeamId} />
                             ) : (
                                 <div className="h-full flex items-center justify-center text-gray-400 text-sm italic bg-gray-50 rounded-lg border border-dashed">
                                     Select a team to open secure channel
                                 </div>
                             )}
                         </div>
                     </div>
                 </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
