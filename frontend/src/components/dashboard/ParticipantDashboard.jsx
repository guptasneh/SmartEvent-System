import React, { useState } from 'react';
import TeamCard from '../team/TeamCard';
import TeamDiscovery from './TeamDiscovery';
import { useAuth } from '../../hooks/useAuth';

const ParticipantDashboard = () => {
    const { user } = useAuth();
    const [showDiscovery, setShowDiscovery] = useState(false);
    
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">My Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                
                {/* Event Info Card */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Hackathon 2026</h3>
                    <p className="text-sm text-gray-600 mb-4">You are currently checked {user?.checkedIn ? 'IN' : 'OUT'}. Location: {user?.lastZone || 'Entrance'}</p>
                    
                    <div className="bg-gray-50 border border-gray-200 rounded p-3">
                       <h4 className="text-sm font-bold text-primary mb-1">Up Next</h4>
                       <p className="text-sm font-medium">Mentoring Round 1</p>
                       <p className="text-xs text-gray-500">Starts in 45m | At tables</p>
                    </div>
                </div>

                {/* Team Info / Matchmaking Section */}
                <div className="xl:col-span-2">
                    {user?.teamId ? (
                        <TeamCard teamId={user.teamId._id || user.teamId} />
                    ) : showDiscovery ? (
                        <TeamDiscovery onBack={() => setShowDiscovery(false)} />
                    ) : (
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center h-full text-center min-h-[300px]">
                            <h3 className="text-lg font-bold text-gray-800 mb-2">No Team Found</h3>
                            <p className="text-gray-500 mb-6 max-w-md">You have not joined any team yet. Forming or joining a team is required to participate in the hackathon.</p>
                            <button 
                                onClick={() => setShowDiscovery(true)}
                                className="bg-primary hover:bg-indigo-600 px-6 py-2.5 text-white font-bold rounded shadow transition flex items-center gap-2"
                            >
                                <span>🔍</span> Find a Team
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default ParticipantDashboard;
