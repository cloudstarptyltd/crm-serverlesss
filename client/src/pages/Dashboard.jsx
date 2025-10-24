import { useEffect, useState } from 'react';
import { contactsAPI, dealsAPI, tasksAPI } from '../services/api';
import './Dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState({
    totalContacts: 0,
    totalDeals: 0,
    totalTasks: 0,
    pendingTasks: 0,
    totalDealValue: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const [contactsRes, dealsRes, tasksRes] = await Promise.all([
        contactsAPI.getAll(),
        dealsAPI.getAll(),
        tasksAPI.getAll(),
      ]);

      const contacts = contactsRes.data;
      const deals = dealsRes.data;
      const tasks = tasksRes.data;

      const totalDealValue = deals.reduce((sum, deal) => sum + (deal.amount || 0), 0);
      const pendingTasks = tasks.filter(task => task.status === 'pending').length;

      setStats({
        totalContacts: contacts.length,
        totalDeals: deals.length,
        totalTasks: tasks.length,
        pendingTasks,
        totalDealValue,
      });
      setError(null);
    } catch (err) {
      console.error('Error fetching stats:', err);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total Contacts</h3>
            <p className="stat-value">{stats.totalContacts}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💼</div>
          <div className="stat-content">
            <h3>Total Deals</h3>
            <p className="stat-value">{stats.totalDeals}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✓</div>
          <div className="stat-content">
            <h3>Total Tasks</h3>
            <p className="stat-value">{stats.totalTasks}</p>
            <p className="stat-subtitle">{stats.pendingTasks} pending</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Deal Value</h3>
            <p className="stat-value">${stats.totalDealValue.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-info">
        <h2>Welcome to CRM System</h2>
        <p>
          Manage your customer relationships, track deals, and stay on top of your tasks
          all in one place.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
