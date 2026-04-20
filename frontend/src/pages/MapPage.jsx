import React from 'react';
import VenueMap from '../components/map/VenueMap';
import CrowdDensity from '../components/crowd/CrowdDensity';
import QuickFind from '../components/map/QuickFind';

const MapPage = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800 border-b pb-2">Venue Navigation & Crowd Control</h1>
            <QuickFind />
            <VenueMap />
            <CrowdDensity />
        </div>
    );
};
export default MapPage;
