import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="flex flex-col items-center justify-center h-screen bg-sidebar text-white">
    <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
    <p className="text-xl mb-6">Page not found</p>
    <Link to="/" className="bg-primary px-6 py-2 rounded font-semibold hover:bg-opacity-90">Go Home</Link>
  </div>
);
export default NotFound;
