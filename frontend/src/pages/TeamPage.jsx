import React from 'react';
import TeamCard from '../components/team/TeamCard';
import TeamChat from '../components/chat/TeamChat';
import { useAuth } from '../hooks/useAuth';

const TeamPage = () => {
    const { user } = useAuth();
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800 border-b pb-2">My Team</h1>
            {user?.teamId ? (
                 <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                     <div className="xl:col-span-2"><TeamCard teamId={user.teamId._id || user.teamId} /></div>
                     <div className="xl:col-span-1"><TeamChat teamId={user.teamId._id || user.teamId} /></div>
                 </div>
            ) : <p>You have no team yet.</p>}
        </div>
    );
};
export default TeamPage;
