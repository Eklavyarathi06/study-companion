import React from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { StudyProvider } from './context/StudyContext';
import Dashboard from './pages/Dashboard';
import Subjects   from './pages/Subjects';
import Tasks       from './pages/Tasks';
import Revision    from './pages/Revision';
import AITools     from './pages/AITools';
import './App.css';

const NAV = [
  { to: '/dashboard', icon: '📊', label: 'Dashboard'  },
  { to: '/subjects',  icon: '📚', label: 'Subjects'   },
  { to: '/tasks',     icon: '✅', label: 'Tasks'      },
  { to: '/revision',  icon: '🔁', label: 'Revision'   },
  { to: '/ai-tools',  icon: '🤖', label: 'AI Tools'   },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">🎓</div>
        <div className="logo-text">
          StudyAI
          <span>Companion</span>
        </div>
      </div>
      <nav className="sidebar-nav">
        {NAV.map(n => (
          <NavLink key={n.to} to={n.to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <span className="nav-icon">{n.icon}</span>
            {n.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        Built with React ⚛️
      </div>
    </aside>
  );
}

export default function App() {
  return (
    <StudyProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Sidebar />
          <div className="main-content">
            <Routes>
              <Route path="/"           element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard"  element={<Dashboard />} />
              <Route path="/subjects"   element={<Subjects />} />
              <Route path="/tasks"      element={<Tasks />} />
              <Route path="/revision"   element={<Revision />} />
              <Route path="/ai-tools"   element={<AITools />} />
            </Routes>
          </div>
        </div>
        <ToastContainer position="bottom-right" theme="dark" autoClose={2500} />
      </BrowserRouter>
    </StudyProvider>
  );
}