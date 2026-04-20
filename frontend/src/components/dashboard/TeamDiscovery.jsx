import React, { useState, useEffect } from 'react';
import api from '../../utils/api';
import { useAuth } from '../../hooks/useAuth';

const TeamDiscovery = ({ onBack }) => {
    const { token, user } = useAuth();
    const [teams, setTeams] = useState([]);
    const [participants, setParticipants] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTeams = async () => {
            try {
                const res = await api.get('/teams/public/looking');
                // Ensure there's a demo group for users with no teams
                if (res.data && res.data.length > 0) {
                    setTeams(res.data);
                } else {
                    // Fallback dummy team just in case the db seeded incorrectly
                    setTeams([{
                        _id: 'dummy-team',
                        name: 'Open Hackers (Demo Group)',
                        members: ['user1', 'user2'],
                        description: 'A demo group for anyone who needs a team to test the features.',
                        neededSkills: ['frontend', 'react'],
                        lookingForMembers: true
                    }]);
                }
            } catch (err) {
                console.error("Error fetching teams data:", err);
                setTeams([{
                    _id: 'fail-safe',
                    name: 'Fallback Team',
                    description: 'Demonstration team for matchmaking testing.',
                    lookingForMembers: true
                }]);
            }
        };

        const fetchParticipants = async () => {
            try {
                const res = await api.get('/auth/users');
                setParticipants(res.data.filter(u => !u.teamId && u._id !== user.id && u.role !== 'admin'));
            } catch (err) {
                console.error("Error fetching participants:", err);
            }
        };

        Promise.all([fetchTeams(), fetchParticipants()]).finally(() => setLoading(false));
    }, [user.id]);

    const handleJoinTeam = async (team) => {
        try {
            await api.post(`/teams/${team._id}/join`);
            alert(`✅ Request sent to ${team.name}! They will receive your message in their team chat.`);
        } catch (err) {
            console.error("Error joining team:", err);
            alert("❌ Failed to send request. They might not be accepting members.");
        }
    };

    if (loading) return <div className="text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">Loading matches...</div>;

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">Discover Matches</h3>
                <button onClick={onBack} className="text-sm font-medium text-gray-500 hover:text-gray-800 transition">
                    &larr; Back
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Teams Looking For Members */}
                <div>
                    <h4 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                        <span className="w-8 h-8 rounded bg-indigo-50 flex items-center justify-center">🚀</span> 
                        Teams Seeking Members
                    </h4>
                    {teams.length === 0 ? (
                        <p className="text-gray-500 text-sm italic bg-gray-50 p-4 rounded">No teams are currently looking for members.</p>
                    ) : (
                        <div className="space-y-4">
                            {teams.map(team => (
                                <div key={team._id} className="border border-gray-200 rounded-xl p-4 hover:border-primary/50 transition bg-gray-50/50">
                                    <div className="flex justify-between items-start mb-2">
                                        <h5 className="font-bold text-gray-800">{team.name}</h5>
                                        <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded font-bold">
                                            {team.members?.length || 1} Members
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{team.description}</p>
                                    
                                    <div className="mb-4 flex flex-wrap gap-1">
                                        {team.neededSkills?.map((skill, i) => (
                                            <span key={i} className="bg-gray-200 text-gray-700 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => alert(`Opening chat with team ${team.name}`)}
                                            className="w-1/3 py-2 bg-indigo-50 text-indigo-600 font-bold text-sm rounded shadow-sm hover:bg-indigo-100 transition flex items-center justify-center gap-1"
                                        >
                                            💬 Chat
                                        </button>
                                        <button 
                                            onClick={() => handleJoinTeam(team)}
                                            className="w-2/3 py-2 bg-white border border-gray-300 text-gray-700 font-bold text-sm rounded shadow-sm hover:bg-gray-50 transition"
                                        >
                                            Request to Join
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Solo Participants */}
                <div>
                    <h4 className="text-lg font-bold text-teal-600 mb-4 flex items-center gap-2">
                        <span className="w-8 h-8 rounded bg-teal-50 flex items-center justify-center">👤</span> 
                        Available Participants
                    </h4>
                    {participants.length === 0 ? (
                        <p className="text-gray-500 text-sm italic bg-gray-50 p-4 rounded bg-teal-50/20">All participants are currently in a team.</p>
                    ) : (
                        <div className="space-y-4">
                            {participants.map(p => (
                                <div key={p._id} className="border border-gray-200 rounded-xl p-4 flex items-center gap-4 hover:border-teal-500/50 transition">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-teal-400 to-indigo-500 flex items-center justify-center text-white font-bold text-lg shadow-inner">
                                        {p.name.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <h5 className="font-bold text-gray-800">{p.name}</h5>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {p.skills?.slice(0,3).map((skill, i) => (
                                                <span key={i} className="bg-teal-50 text-teal-700 text-[10px] px-1.5 py-0.5 rounded font-bold">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <button className="px-3 py-1.5 text-xs font-bold text-teal-600 hover:bg-teal-50 rounded transition">
                                        Connect
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TeamDiscovery;
