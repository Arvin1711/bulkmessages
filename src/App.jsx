import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Contacts from './pages/Contacts';
import Broadcasts from './pages/Broadcasts';
import Settings from './pages/Settings';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/broadcasts" element={<Broadcasts />} />
            <Route path="/integrations" element={<Settings />} />
            {/* Fallbacks for deleted older routes */}
            <Route path="/leads" element={<Navigate to="/contacts" replace />} />
            <Route path="/campaigns" element={<Navigate to="/broadcasts" replace />} />
            <Route path="/settings" element={<Navigate to="/integrations" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
