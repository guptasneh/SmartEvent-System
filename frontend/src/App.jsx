import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import MapPage from './pages/MapPage';
import TeamPage from './pages/TeamPage';
import SchedulePage from './pages/SchedulePage';
import GlobalChatPage from './pages/GlobalChatPage';
import RubricsPage from './pages/RubricsPage';
import LeaderboardPage from './pages/LeaderboardPage';
import { useAuth } from './hooks/useAuth';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Chatbot from './components/chatbot/Chatbot';

const Layout = () => (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
           <Outlet />
        </main>
      </div>
      <Chatbot />
    </div>
);

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
             <Route index element={<Dashboard />} />
             <Route path="map" element={<MapPage />} />
             <Route path="team" element={<TeamPage />} />
             <Route path="schedule" element={<SchedulePage />} />
             <Route path="chat" element={<GlobalChatPage />} />
             <Route path="rubrics" element={<RubricsPage />} />
             <Route path="leaderboard" element={<LeaderboardPage />} />
             <Route path="sos" element={<div><h1>SOS Panel is located within the Admin Command Center dashboard!</h1></div>} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
