import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

const TeamCoverageRadar = ({ coverageScore }) => {
    if(!coverageScore) return null;

    const data = [
        { subject: 'Frontend', A: coverageScore.frontend, fullMark: 100 },
        { subject: 'Backend', A: coverageScore.backend, fullMark: 100 },
        { subject: 'ML/AI', A: coverageScore.ml, fullMark: 100 },
        { subject: 'Design', A: coverageScore.design, fullMark: 100 },
        { subject: 'DevOps', A: coverageScore.devops, fullMark: 100 },
    ];

    return (
        <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" tick={{fill: '#374151', fontSize: 12}} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Tooltip />
                    <Radar name="Coverage" dataKey="A" stroke="#6366F1" fill="#6366F1" fillOpacity={0.5} />
                </RadarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TeamCoverageRadar;
