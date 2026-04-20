import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';

const RubricsPage = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({ eventName: 'SmartEvent Hackathon', rubricsVisible: true });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadConf = async () => {
        try {
            const res = await api.get('/settings');
            setSettings(res.data);
        } catch(e) {}
        setLoading(false);
    };
    loadConf();
  }, []);

  const rubrics = [
    {
      title: "Innovation & Originality",
      weight: "25%",
      description: "How unique and creative is the solution? Does it introduce a novel approach to existing problems or tackle an entirely new domain?",
      icon: "💡",
      color: "from-amber-400 to-orange-500",
      points: [
        "Uniqueness of the concept",
        "Creative use of requested technologies",
        "Addresses a proven gap in the market"
      ]
    },
    {
      title: "Technical Complexity",
      weight: "25%",
      description: "How sophisticated is the code? Judges evaluate the architecture, code cleanliness, and the complexity of integrations/APIs used.",
      icon: "⚙️",
      color: "from-blue-500 to-indigo-600",
      points: [
        "Scalability and robustness of architecture",
        "Effective use of frameworks and APIs",
        "Clean, organized, and adequately documented code"
      ]
    },
    {
      title: "Impact & Viability",
      weight: "20%",
      description: "Does the project solve a real-world problem? This measures the commercial or social viability of the hackathon project.",
      icon: "🌍",
      color: "from-emerald-400 to-teal-500",
      points: [
        "Identifiable target audience",
        "Realistic business or distribution model",
        "Measurable positive impact"
      ]
    },
    {
      title: "Design & UX/UI",
      weight: "15%",
      description: "How intuitive and visually appealing is the product? A great backend needs an equally accessible and premium frontend experience.",
      icon: "🎨",
      color: "from-pink-400 to-rose-500",
      points: [
        "Aesthetic and modern visual design",
        "Intuitive navigation and accessible layouts",
        "Polished micro-animations and responsiveness"
      ]
    },
    {
      title: "Pitch & Execution",
      weight: "15%",
      description: "How well did the team present their idea? This covers the live demonstration, pitch deck, and ability to answer Q&A from judges.",
      icon: "🎤",
      color: "from-violet-500 to-fuchsia-500",
      points: [
        "Clarity and confidence in presentation",
        "A functioning, bug-free live demo",
        "Effective responses during Q&A"
      ]
    }
  ];

  if(loading) return <div>Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto pb-10">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">{settings.eventName} - Rubrics</h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          This is exactly how our judges will be scoring your final submissions. Understand these criteria to maximize your team's overall evaluation score!
        </p>
      </div>

      {!settings.rubricsVisible ? (
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-12 text-center flex flex-col items-center">
              <span className="text-6xl mb-4">🤫</span>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Evaluation Criteria Hidden</h2>
              <p className="text-gray-500">The event organizers have temporarily hidden the detailed scoring rubrics. Please check back later or ask an admin.</p>
          </div>
      ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rubrics.map((r, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className={`h-3 w-full bg-gradient-to-r ${r.color}`}></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl shadow-sm border border-gray-100">
                      {r.icon}
                    </div>
                    <span className={`bg-gradient-to-r ${r.color} text-transparent bg-clip-text font-black text-2xl`}>
                      {r.weight}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{r.title}</h3>
                  <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                    {r.description}
                  </p>
                  
                  <div className="bg-gray-50 rounded-xl p-4">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Key Focus Areas</h4>
                    <ul className="space-y-2">
                      {r.points.map((point, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700 font-medium">
                          <span className="text-indigo-500 mt-0.5">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-gradient-to-br from-gray-900 to-indigo-900 rounded-2xl shadow-lg p-8 flex flex-col justify-center items-center text-center text-white border border-gray-800">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <span>🏆</span> Final Scoring
                </h3>
                <p className="text-gray-300 text-sm mb-6 max-w-sm">
                    The judges will aggregate the scores across all 5 areas for a maximum score of <span className="font-bold text-white bg-indigo-500 px-2 py-0.5 rounded">100 points</span>. Scores will be revealed dynamically on the Pulse leaderboard.
                </p>
                <button 
                    onClick={() => navigate('/leaderboard')}
                    className="bg-white text-indigo-900 font-bold py-2 px-6 rounded-full hover:bg-gray-100 transition shadow-lg w-full max-w-[200px]"
                >
                    View Leaderboard
                </button>
            </div>
          </div>
      )}
    </div>
  );
};

export default RubricsPage;
