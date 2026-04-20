import React from 'react';
import PulseLeaderboard from '../components/evaluation/PulseLeaderboard';

const LeaderboardPage = () => {
  return (
    <div className="max-w-4xl mx-auto pb-10">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Hackathon Leaderboard</h1>
        <p className="text-gray-500 mt-2">Live aggregate standings based on the judges' rubric evaluation scores.</p>
      </div>
      
      <PulseLeaderboard />
    </div>
  );
};

export default LeaderboardPage;
