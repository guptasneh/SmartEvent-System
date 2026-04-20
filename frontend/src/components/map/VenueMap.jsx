import React, { useState, useEffect } from 'react';
import { MapContainer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../utils/api';
import { useSocket } from '../../hooks/useSocket';
import { useAuth } from '../../hooks/useAuth';

// Venue layout bounds for the static image map
const bounds = [[0,0], [1000, 1000]];

// We'll roughly map 16 nodes to x,y coords
const nodeCoords = {
    Entrance: [50, 500],
    Reception: [150, 500],
    Waiting1: [150, 300],
    Waiting2: [150, 700],
    ZoneA: [400, 200],
    ZoneB: [400, 500],
    ZoneC: [400, 800],
    Canteen: [600, 200],
    Washroom1: [400, 100],
    Washroom2: [400, 900],
    Water1: [700, 200],
    Water2: [700, 500],
    MentorZone: [700, 500],
    HelpDesk: [150, 800],
    RestZone: [800, 800],
    Staircase: [50, 800]
};

const VenueMap = () => {
    const { user, setUser } = useAuth();
    const { crowdData } = useSocket();
    const [path, setPath] = useState([]);
    const [fromNode, setFromNode] = useState('Entrance');
    const [toNode, setToNode] = useState('ZoneA');
    const [myLocation, setMyLocation] = useState(user?.lastZone || 'Entrance');
    const [avoidCrowd, setAvoidCrowd] = useState(false);
    const [participants, setParticipants] = useState([]);

    useEffect(() => {
        if(user && user.lastZone) {
            setMyLocation(user.lastZone);
            setFromNode(user.lastZone);
        }
        fetchParticipants();
    }, [user]);

    const fetchParticipants = async () => {
        try {
            const res = await api.get('/auth/users');
            setParticipants(res.data);
        } catch(e) {
            console.error(e);
        }
    };

    const handleUpdateLocation = async () => {
        try {
            const res = await api.put('/auth/location', { zone: myLocation });
            setUser(res.data); // update context
            alert(`Location successfully updated to ${myLocation}`);
            fetchParticipants(); // refetch so other locations are accurate
        } catch(e) {
            alert("Failed to update location");
        }
    };

    const getRoute = async () => {
        try {
            const res = await api.get(`/map/route?from=${fromNode}&to=${toNode}&avoidCrowd=${avoidCrowd}`);
            setPath(res.data.path);
        } catch(e) {}
    };

    const getCrowdColor = (val) => {
        if(val >= 70) return 'red';
        if(val >= 40) return 'orange';
        return 'green';
    };

    // Custom Icon renderer for Map Nodes
    const createCustomIcon = (nodeName) => {
        const cVal = crowdData[nodeName] || 0;
        const color = getCrowdColor(cVal);
        return L.divIcon({
            className: 'custom-icon',
            html: `<div style="background-color:${color}; width:20px; height:20px; border-radius:50%; border:2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.5);"></div>`,
            iconSize: [20, 20]
        });
    };

    // Custom Icon renderer for Participants
    const createParticipantIcon = (pUser, isMe) => {
        const color = isMe ? '#4f46e5' : '#14b8a6'; // Indigo for me, Teal for others
        const initials = pUser.name ? pUser.name.charAt(0).toUpperCase() : 'U';
        return L.divIcon({
            className: 'participant-icon',
            html: `<div style="background-color:${color}; color:white; font-weight:bold; width:28px; height:28px; border-radius:50%; border:2px solid white; display:flex; align-items:center; justify-content:center; font-size:12px; box-shadow: 0 4px 6px rgba(0,0,0,0.3); z-index: 1000;">${initials}</div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14] // center it perfectly
        });
    };

    return (
        <div className="flex flex-col md:flex-row gap-6 h-[70vh]">
             <div className="w-full md:w-1/3 bg-white p-4 rounded-xl shadow overflow-y-auto">
                <h3 className="font-bold text-lg mb-4 text-primary">Location Settings</h3>
                
                <div className="bg-indigo-50 rounded p-4 mb-6">
                    <label className="block text-xs font-bold text-indigo-800 uppercase mb-2">My Current Location</label>
                    <div className="flex gap-2">
                        <select className="flex-1 border-indigo-200 rounded p-2 text-sm bg-white" value={myLocation} onChange={(e) => setMyLocation(e.target.value)}>
                            {Object.keys(nodeCoords).map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                        <button onClick={handleUpdateLocation} className="bg-indigo-600 text-white font-bold px-4 py-2 rounded text-sm hover:bg-indigo-700 transition">
                            Save
                        </button>
                    </div>
                </div>

                <h3 className="font-bold text-lg mb-4 text-gray-700 border-t pt-4">Smart Navigator</h3>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">From</label>
                        <select className="w-full border rounded p-2" value={fromNode} onChange={(e) => setFromNode(e.target.value)}>
                            {Object.keys(nodeCoords).map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">To</label>
                        <select className="w-full border rounded p-2" value={toNode} onChange={(e) => setToNode(e.target.value)}>
                            {Object.keys(nodeCoords).map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                    </div>
                    
                    <label className="flex items-center space-x-2">
                        <input type="checkbox" checked={avoidCrowd} onChange={(e) => setAvoidCrowd(e.target.checked)} />
                        <span className="text-sm font-medium">Avoid Crowded Zones</span>
                    </label>

                    <button onClick={getRoute} className="w-full bg-primary text-white font-bold py-2 rounded hover:bg-indigo-600 transition">
                        Find Route
                    </button>

                    {path.length > 0 && (
                        <div className="mt-4 p-3 bg-gray-50 border rounded text-xs">
                            <strong className="text-gray-700">Turn-by-turn:</strong>
                            <ol className="list-decimal pl-4 mt-2 space-y-1">
                                {path.map((node, i) => <li key={i}>{node}</li>)}
                            </ol>
                        </div>
                    )}
                </div>
             </div>

             <div className="flex-1 rounded-xl overflow-hidden shadow border border-gray-200 relative">
                <MapContainer center={[500, 500]} zoom={0} minZoom={-1} maxZoom={2} crs={L.CRS.Simple} style={{ height: '100%', width: '100%', backgroundColor: '#f9fafb' }}>
                    
                    {/* Render Map Nodes */}
                    {Object.entries(nodeCoords).map(([name, coords]) => (
                        <Marker key={name} position={coords} icon={createCustomIcon(name)}>
                            <Popup>
                                <div className="text-center font-bold">
                                    {name}<br/>
                                    <span className="text-xs font-normal">Crowd Density: {crowdData[name] || 0}%</span>
                                </div>
                            </Popup>
                        </Marker>
                    ))}

                    {/* Render Participants */}
                    {participants.map((p, idx) => {
                        const baseCoords = nodeCoords[p.lastZone];
                        if(!baseCoords) return null;
                        
                        // Add a slight offset so avatars don't stack directly on the green dot or perfectly on each other
                        const offsetCoords = [
                            baseCoords[0] + 15 + (Math.random() * 20 - 10),
                            baseCoords[1] + 15 + (Math.random() * 20 - 10)
                        ];

                        const isMe = user && p._id === user.id;

                        return (
                            <Marker key={p._id || idx} position={offsetCoords} icon={createParticipantIcon(p, isMe)} zIndexOffset={isMe ? 1000 : 500}>
                                <Popup>
                                    <div className="font-bold text-center">
                                        {isMe ? 'You (Current Location)' : p.name}<br/>
                                        <span className="text-xs font-normal text-gray-500">{p.role === 'admin' ? 'Administrator' : p.skills ? p.skills.join(', ') : 'Participant'}</span>
                                    </div>
                                </Popup>
                            </Marker>
                        )
                    })}

                    {/* Render Highlighted Path */}
                    {path.length > 1 && (
                         <Polyline 
                           positions={path.map(n => nodeCoords[n])} 
                           color="#4f46e5" 
                           weight={4} 
                           dashArray="10, 10" 
                           className="animate-pulse"
                         />
                    )}

                </MapContainer>
             </div>
        </div>
    );
};

export default VenueMap;
