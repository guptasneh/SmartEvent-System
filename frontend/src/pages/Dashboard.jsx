import React from 'react';
import { useAuth } from '../hooks/useAuth';
import ParticipantDashboard from '../components/dashboard/ParticipantDashboard';
import AdminDashboard from '../components/dashboard/AdminDashboard';

const Dashboard = () => {
  const { user } = useAuth();
  return user?.role === 'admin' ? <AdminDashboard /> : <ParticipantDashboard />;
};
export default Dashboard;
