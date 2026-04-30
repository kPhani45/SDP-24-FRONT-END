import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  LogOut, Users, Award, BarChart3, Lock,
  Eye, FileText, CheckSquare, CheckCircle, Clock, Flag, MapPin, AlertTriangle, Camera, Activity, Home, BookOpen, TrendingUp
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Navbar from '../components/Navbar';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const [candidates, setCandidates] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('isAdminAuth') === 'true');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  const [checklist, setChecklist] = useState([
    { id: 1, task: 'Verify EVM Seals at Booths #23 & #24', completed: true },
    { id: 2, task: 'Check Voter ID verification process', completed: false },
    { id: 3, task: 'Assess queue management outside booth', completed: true },
    { id: 4, task: 'Confirm presence of security personnel', completed: false },
    { id: 5, task: 'Ensure accessibility for disabled voters', completed: false },
  ]);

  const toggleChecklist = (id) => {
    setChecklist(checklist.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchCandidates();
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      localStorage.setItem('isAdminAuth', 'true');
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid admin credentials. Access denied.');
      setPassword('');
    }
  };

  const fetchCandidates = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/candidates');
      setCandidates(response.data);
    } catch (error) {
      console.error('Failed to fetch candidates, using mock data instead', error);
      setCandidates([
        { id: 1, name: "mohan", branch: "Bangalore HQ", voteCount: 15, voters: ["sarah", "dev"] },
        { id: 2, name: "phani", branch: "MI", voteCount: 8, voters: ["jenny"] }
      ]);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdminAuth');
    navigate('/');
  };

  const totalVotes = candidates.reduce((sum, candidate) => sum + candidate.voteCount, 0);
  const sortedCandidates = [...candidates].sort((a, b) => b.voteCount - a.voteCount);

  const assignedLocations = [
    { id: 1, name: 'Booth #23 - North Delhi', status: 'Active' },
    { id: 2, name: 'Booth #24 - North Delhi', status: 'Active' },
    { id: 3, name: 'Booth #25 - East Delhi', status: 'Pending' },
    { id: 4, name: 'Booth #26 - East Delhi', status: 'Pending' }
  ];

  const recentAlerts = [
    { id: 1, message: 'Queue management issue at Booth #23', time: '10 min ago', type: 'warning' },
    { id: 2, message: 'Voter ID verification delay', time: '25 min ago', type: 'info' },
    { id: 3, message: 'EVM technical check required', time: '45 min ago', type: 'critical' }
  ];

  if (!isAuthenticated) {
    return (
      <div className="admin-login-wrapper">
        <Navbar />
        <div className="admin-login-content">
          <div className="admin-login-card">
            <Lock size={48} />
            <h2>Admin Portal</h2>
            <p>Access restricted to authorized personnel</p>
            {error && <div className="admin-error">{error}</div>}
            <form onSubmit={handleLogin} className="admin-login-form">
              <input
                type="password"
                className="admin-input"
                placeholder="Enter Admin Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit" className="admin-login-btn">Secure Login</button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const renderOverview = () => (
    <div className="overview-container">
      <div className="overview-header">
        <div>
          <h2>Observer Dashboard</h2>
          <p>Monitor and report election activities</p>
        </div>
        <div className="status-badge">
          <span className="dot"></span> Active Observer
        </div>
      </div>

      <div className="overview-stats-grid">
        <div className="overview-stat-card">
          <div className="stat-icon-wrapper check"><CheckCircle size={28} /></div>
          <div className="stat-info">
            <h3>BOOTHS MONITORED</h3>
            <p>12</p>
          </div>
        </div>
        <div className="overview-stat-card">
          <div className="stat-icon-wrapper doc"><FileText size={28} /></div>
          <div className="stat-info">
            <h3>REPORTS SUBMITTED</h3>
            <p>0</p>
          </div>
        </div>
        <div className="overview-stat-card">
          <div className="stat-icon-wrapper clock"><Clock size={28} /></div>
          <div className="stat-info">
            <h3>HOURS ACTIVE</h3>
            <p>4.5</p>
          </div>
        </div>
        <div className="overview-stat-card">
          <div className="stat-icon-wrapper flag"><Flag size={28} /></div>
          <div className="stat-info">
            <h3>ISSUES FLAGGED</h3>
            <p>0</p>
          </div>
        </div>
      </div>

      <div className="overview-content-grid">
        <div className="content-card locations-card">
          <div className="card-header-title">
            <MapPin size={20} />
            <h3>Assigned Locations</h3>
          </div>
          <div className="locations-list">
            {assignedLocations.map(loc => (
              <div key={loc.id} className="location-item">
                <div className="loc-name">
                  <MapPin size={16} color="#94a3b8" /> {loc.name}
                </div>
                <span className={`status-tag ${loc.status.toLowerCase()}`}>{loc.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="content-card alerts-card">
          <div className="card-header-title">
            <AlertTriangle size={20} />
            <h3>Recent Alerts</h3>
          </div>
          <div className="alerts-list">
            {recentAlerts.map(alert => (
              <div key={alert.id} className={`alert-item ${alert.type}`}>
                <div className="alert-dot"></div>
                <div className="alert-content">
                  <p>{alert.message}</p>
                  <span>{alert.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="quick-actions-section">
        <h3>Quick Actions</h3>
        <div className="quick-actions-grid">
          <button className="action-btn">
            <FileText size={32} color="#94a3b8" />
            <span>Submit Report</span>
          </button>
          <button className="action-btn">
            <Camera size={32} color="#94a3b8" />
            <span>Capture Photo</span>
          </button>
          <button className="action-btn">
            <CheckSquare size={32} color="#94a3b8" />
            <span>View Checklist</span>
          </button>
          <button className="action-btn">
            <Flag size={32} color="#3b82f6" className="flag-icon-blue" />
            <span>Flag Issue</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderLiveResults = () => (
    <div className="admin-dashboard-classic">
      <header className="admin-header">
        <div className="header-title">
          <Award size={32} color="var(--primary)" />
          <h1>Admin Dashboard: Live Results</h1>
        </div>
      </header>

      <div className="stats-cards">
        <div className="stat-card">
          <Users size={24} />
          <div className="stat-info">
            <h3>Total Candidates</h3>
            <p>{candidates.length}</p>
          </div>
        </div>
        <div className="stat-card">
          <BarChart3 size={24} />
          <div className="stat-info">
            <h3>Total Votes Cast</h3>
            <p>{totalVotes}</p>
          </div>
        </div>
      </div>

      <div className="results-container">
        <h2>Election Standings</h2>
        <div className="results-table">
          <div className="table-header">
            <span>Rank</span>
            <span>Candidate Name</span>
            <span>Branch</span>
            <span>Votes</span>
            <span>Percentage</span>
          </div>
          {sortedCandidates.map((candidate, index) => {
            const percentage = totalVotes > 0 ? Math.round((candidate.voteCount / totalVotes) * 100) : 0;
            return (
              <div key={candidate.id} className="table-row">
                <span className="rank">#{index + 1}</span>
                <span className="name">{candidate.name}</span>
                <span className="branch" style={{ color: '#64748b', fontWeight: '500', fontSize: '0.9rem' }}>{candidate.branch || 'General'}</span>
                <span className="votes">{candidate.voteCount}</span>
                <span className="percentage">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
                  </div>
                  {percentage}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderSubmitReport = () => (
    <div className="tab-pane-container">
      <div className="tab-header fade-in">
        <div className="tab-icon-wrapper"><FileText size={28} className="tab-icon" /></div>
        <div>
          <h2>Submit Observation Report</h2>
          <p>File a new report for your assigned location</p>
        </div>
      </div>
      <div className="submit-report-form fade-in slide-up">
        <div className="form-group">
          <label>Location</label>
          <select className="form-input custom-select">
            {assignedLocations.map(loc => <option key={loc.id} value={loc.id}>{loc.name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Observation Title</label>
          <input type="text" className="form-input" placeholder="e.g. Queue Management Issue" />
        </div>
        <div className="form-group">
          <label>Details</label>
          <textarea className="form-input" rows="5" placeholder="Describe your observation clearly and accurately..."></textarea>
        </div>
        <div className="form-actions">
          <button className="btn-secondary"><Camera size={18} /> Attach Photo</button>
          <button className="btn-primary">Submit Report</button>
        </div>
      </div>
    </div>
  );

  const reportData = [
    { name: '08:00', reports: 0 },
    { name: '10:00', reports: 2 },
    { name: '12:00', reports: 5 },
    { name: '14:00', reports: 3 },
    { name: '16:00', reports: 7 },
  ];

  const renderMyReports = () => (
    <div className="tab-pane-container">
      <div className="tab-header fade-in">
        <div className="tab-icon-wrapper"><BarChart3 size={28} className="tab-icon" /></div>
        <div>
          <h2>My Reports</h2>
          <p>Track your submitted observation reports over time</p>
        </div>
      </div>
      
      <div className="chart-container glassmorphic fade-in slide-up">
        <h3>Reports Activity Today</h3>
        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={reportData} margin={{ top: 20, right: 30, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorReports" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} dy={10} />
              <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} dx={-10} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} 
                cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '3 3' }}
              />
              <Area type="monotone" dataKey="reports" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorReports)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="reports-list fade-in slide-up" style={{ animationDelay: '0.1s' }}>
        <h3 className="section-title">Recent Submissions</h3>
        <div className="report-card">
          <div className="report-card-header">
            <h4>EVM Technical Check</h4>
            <span className="status-tag pending">Pending Review</span>
          </div>
          <p className="report-desc">Routine check performed at Booth #23. All systems operational but one machine needed a restart.</p>
          <div className="report-card-footer">
            <span className="report-meta"><Clock size={14} /> 14:30 PM</span>
            <span className="report-meta"><MapPin size={14} /> Booth #23</span>
          </div>
        </div>
        <div className="report-card">
          <div className="report-card-header">
            <h4>Voter Verification Delay</h4>
            <span className="status-tag active">Resolved</span>
          </div>
          <p className="report-desc">Long queue formed due to slow verification. Extra personnel requested and provided.</p>
          <div className="report-card-footer">
            <span className="report-meta"><Clock size={14} /> 10:15 AM</span>
            <span className="report-meta"><MapPin size={14} /> Booth #24</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderChecklist = () => (
    <div className="tab-pane-container">
      <div className="tab-header fade-in">
        <div className="tab-icon-wrapper"><CheckSquare size={28} className="tab-icon" /></div>
        <div>
          <h2>Observer Checklist</h2>
          <p>Ensure all pre-requisites and ongoing checks are completed</p>
        </div>
      </div>
      <div className="checklist-container fade-in slide-up">
        {checklist.map(item => (
          <div 
            key={item.id} 
            className={`checklist-item ${item.completed ? 'completed' : ''}`} 
            onClick={() => toggleChecklist(item.id)}
          >
            <div className={`custom-checkbox ${item.completed ? 'checked' : ''}`}>
              {item.completed && <CheckSquare size={16} color="white" />}
            </div>
            <span className="task-text">{item.task}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="admin-layout-wrapper">
      {/* Top Navigation Bar */}
      <div className="admin-topbar">
        <div className="topbar-brand">
          <CheckSquare className="brand-icon" size={24} />
          <span className="brand-text">EMIS</span>
        </div>
        <div className="topbar-links">
          <button className="topbar-link"><Home size={18} /> Home</button>
          <button className="topbar-link"><BookOpen size={18} /> Education</button>
          <button className="topbar-link"><TrendingUp size={18} /> Progress</button>
          <button className="topbar-link active"><Activity size={18} /> Dashboard</button>
        </div>
        <div className="topbar-user">
          <div className="user-profile">
            <Users size={18} />
            <span className="user-name">Ramesh Observer</span>
            <span className="user-badge">OBSERVER</span>
          </div>
          <button onClick={handleLogout} className="topbar-logout">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>

      <div className="admin-content-area">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          <div className="sidebar-header">
            <Eye size={20} className="sidebar-icon" />
            <h2>Observer Panel</h2>
          </div>
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <Activity size={20} /> Overview
            </button>
            <button
              className={`nav-item ${activeTab === 'results' ? 'active' : ''}`}
              onClick={() => setActiveTab('results')}
            >
              <BarChart3 size={20} /> Live Results
            </button>
            <button
              className={`nav-item ${activeTab === 'submit' ? 'active' : ''}`}
              onClick={() => setActiveTab('submit')}
            >
              <FileText size={20} /> Submit Report
            </button>
            <button
              className={`nav-item ${activeTab === 'myreports' ? 'active' : ''}`}
              onClick={() => setActiveTab('myreports')}
            >
              <FileText size={20} /> My Reports
            </button>
            <button
              className={`nav-item ${activeTab === 'checklist' ? 'active' : ''}`}
              onClick={() => setActiveTab('checklist')}
            >
              <CheckSquare size={20} /> Checklist
            </button>
          </nav>
        </aside>

        {/* Main Panel */}
        <main className="admin-main-panel">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'results' && renderLiveResults()}
          {activeTab === 'submit' && renderSubmitReport()}
          {activeTab === 'myreports' && renderMyReports()}
          {activeTab === 'checklist' && renderChecklist()}
        </main>
      </div>
    </div>
  );
}
