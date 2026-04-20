import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import PanicButton from '../sos/PanicButton';

const Navbar = () => {
    const { user, logout } = useAuth();
    
    return (
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 z-10">
            <div className="font-semibold text-lg text-gray-800">
               Welcome back, {user?.name}
            </div>
            <div className="flex items-center space-x-4">
                {user?.role !== 'admin' && <PanicButton />}
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                    {user?.name.charAt(0).toUpperCase()}
                </div>
                <button onClick={logout} className="text-sm text-gray-500 hover:text-red-500">
                    Logout
                </button>
            </div>
        </header>
    );
};

export default Navbar;
