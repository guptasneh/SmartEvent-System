import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import TeamCoverageRadar from './TeamCoverageRadar';

const TeamCard = ({ teamId }) => {
    const [team, setTeam] = useState(null);
    const [availableUsers, setAvailableUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState('');

    const loadTeam = async () => {
        try {
            const res = await api.get(`/teams/${teamId}`);
            setTeam(res.data);
        } catch(e) { }
    };

    const loadAvailableUsers = async () => {
        try {
            const res = await api.get('/auth/users');
            setAvailableUsers(res.data.filter(u => !u.teamId && u.role !== 'admin'));
        } catch(e) {}
    };

    useEffect(() => {
        if(teamId) {
            loadTeam();
            loadAvailableUsers();
        }
    }, [teamId]);

    const handleAddMember = async () => {
        if(!selectedUser) return;
        try {
            await api.post(`/teams/${teamId}/add-member`, { userId: selectedUser });
            alert("Member added successfully!");
            setSelectedUser('');
            loadTeam();
            loadAvailableUsers();
        } catch (e) {
            alert(e.response?.data?.msg || "Failed to add member");
        }
    };

    if (!team) return <div>Loading...</div>;

    const canAddMembers = team.members.length < 4;

    return (
        <div className="bg-white p-6 rounded-xl shadow border border-gray-100 flex flex-col md:flex-row gap-6">
            <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                    <h2 className="text-2xl font-bold text-gray-800">{team.name}</h2>
                    {team.mentorId && (
                       <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full">
                           Mentor: {team.mentorId.name}
                       </span>
                    )}
                </div>
                <p className="text-gray-600 mb-4">{team.description}</p>
                
                <h4 className="font-bold text-sm text-gray-400 uppercase tracking-widest mb-3">Members ({team.members.length}/4)</h4>
                <div className="space-y-3">
                    {team.members.map(m => (
                        <div key={m._id} className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                                {m.name.charAt(0)}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-800">{m.name}</p>
                                <p className="text-xs text-gray-500">{m.skills.join(', ')}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {canAddMembers && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Grow Team</label>
                        <div className="flex gap-2">
                            <select 
                                className="flex-1 border border-gray-300 rounded p-2 text-sm bg-gray-50"
                                value={selectedUser}
                                onChange={(e) => setSelectedUser(e.target.value)}
                            >
                                <option value="">-- Select a Participant --</option>
                                {availableUsers.map(u => (
                                    <option key={u._id} value={u._id}>{u.name} ({u.skills.join(', ')})</option>
                                ))}
                            </select>
                            <button 
                                onClick={handleAddMember}
                                disabled={!selectedUser}
                                className="bg-primary text-white font-bold px-4 py-2 rounded text-sm disabled:opacity-50 hover:bg-indigo-600 transition"
                            >
                                Add Member
                            </button>
                        </div>
                    </div>
                )}

                <div className="mt-6 flex gap-4 text-xs">
                    <div className="bg-gray-50 border rounded p-2">Location: <span className="font-bold">{team.classroomLocation}</span></div>
                    <div className="bg-gray-50 border rounded p-2">Table: <span className="font-bold">{team.tableNumber}</span></div>
                </div>
            </div>
            <div className="w-full md:w-72 bg-gray-50 rounded-xl p-4 flex flex-col items-center">
                <h4 className="font-bold text-sm text-primary text-center">Team Coverage Score</h4>
                <TeamCoverageRadar coverageScore={team.teamCoverageScore} />
            </div>
        </div>
    );
};

export default TeamCard;
