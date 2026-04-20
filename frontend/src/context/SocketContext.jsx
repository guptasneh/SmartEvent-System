import React, { createContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

export const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [crowdData, setCrowdData] = useState({});

  useEffect(() => {
    const s = io('http://localhost:5000');
    setSocket(s);

    s.on('crowd-update', (data) => {
      setCrowdData(data);
    });

    return () => s.disconnect();
  }, []);

  return (
    <SocketContext.Provider value={{ socket, crowdData }}>
      {children}
    </SocketContext.Provider>
  );
};
