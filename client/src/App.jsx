import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import Contacts from './pages/Contacts';
import Deals from './pages/Deals';
import Tasks from './pages/Tasks';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <Router>
      <div className="app">
        <nav className="sidebar">
          <div className="logo">
            <h2>CRM System</h2>
          </div>
          <ul className="nav-menu">
            <li className={activeTab === 'dashboard' ? 'active' : ''}>
              <Link to="/" onClick={() => setActiveTab('dashboard')}>
                <span className="icon">📊</span>
                Dashboard
              </Link>
            </li>
            <li className={activeTab === 'contacts' ? 'active' : ''}>
              <Link to="/contacts" onClick={() => setActiveTab('contacts')}>
                <span className="icon">👥</span>
                Contacts
              </Link>
            </li>
            <li className={activeTab === 'deals' ? 'active' : ''}>
              <Link to="/deals" onClick={() => setActiveTab('deals')}>
                <span className="icon">💼</span>
                Deals
              </Link>
            </li>
            <li className={activeTab === 'tasks' ? 'active' : ''}>
              <Link to="/tasks" onClick={() => setActiveTab('tasks')}>
                <span className="icon">✓</span>
                Tasks
              </Link>
            </li>
          </ul>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/deals" element={<Deals />} />
            <Route path="/tasks" element={<Tasks />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
