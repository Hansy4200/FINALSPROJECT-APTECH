import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import '../styles/Home.css';

export const Home = () => {
  const context = useContext(AppContext);
  if (!context) return <div>Loading...</div>;

  const { issues, workOrders, departments, currentUser, setCurrentUser, users } = context;

  const openIssues = issues.filter((i) => i.status === 'open').length;
  const inProgressWork = workOrders.filter((w) => w.status === 'in-progress').length;
  const completedWork = workOrders.filter((w) => w.status === 'completed').length;

  return (
    <div className="home-container">
      <div className="welcome-section">
        <h1>Management System Dashboard</h1>
        {currentUser ? (
          <p>Welcome back, <strong>{currentUser.name}</strong>! You are logged in as <strong>{currentUser.role}</strong>.</p>
        ) : (
          <div className="login-section">
            <p>Please select a user to continue:</p>
            <div className="user-selection">
              {users.map((user) => (
                <button
                  key={user.id}
                  className="user-btn"
                  onClick={() => setCurrentUser(user)}
                >
                  <div className="user-name">{user.name}</div>
                  <div className="user-role">{user.role}</div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>Total Issues</h3>
            <p className="stat-number">{issues.length}</p>
            <p className="stat-label">{openIssues} open</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Work Orders</h3>
            <p className="stat-number">{workOrders.length}</p>
            <p className="stat-label">{inProgressWork} in progress</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🏢</div>
          <div className="stat-content">
            <h3>Departments</h3>
            <p className="stat-number">{departments.length}</p>
            <p className="stat-label">Active departments</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Completed</h3>
            <p className="stat-number">{completedWork}</p>
            <p className="stat-label">Work orders</p>
          </div>
        </div>
      </div>

      <div className="quick-info">
        <div className="info-section">
          <h2>Recent Issues</h2>
          {issues.length === 0 ? (
            <p className="no-data">No issues yet.</p>
          ) : (
            <div className="info-list">
              {issues.slice(0, 5).map((issue) => (
                <div key={issue.id} className="info-item">
                  <span className={`priority-badge badge-${issue.priority}`}>{issue.priority}</span>
                  <span className="info-title">{issue.title}</span>
                  <span className={`status-badge badge-${issue.status}`}>{issue.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="info-section">
          <h2>Active Work Orders</h2>
          {workOrders.length === 0 ? (
            <p className="no-data">No work orders yet.</p>
          ) : (
            <div className="info-list">
              {workOrders.slice(0, 5).map((wo) => {
                const issue = issues.find((i) => i.id === wo.issueId);
                return (
                  <div key={wo.id} className="info-item">
                    <span className={`priority-badge badge-${wo.priority}`}>{wo.priority}</span>
                    <span className="info-title">{issue?.title || 'Unknown'}</span>
                    <span className={`status-badge badge-${wo.status}`}>{wo.status}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="features-section">
        <h2>Key Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>📋 Department Management</h3>
            <p>Manage departments, assign managers, and organize your agency structure.</p>
          </div>
          <div className="feature-card">
            <h3>📝 Issue Tracking</h3>
            <p>Report and track issues with priority levels and status updates.</p>
          </div>
          <div className="feature-card">
            <h3>✅ Work Order System</h3>
            <p>Create work orders, assign to personnel, and monitor progress.</p>
          </div>
          <div className="feature-card">
            <h3>👥 User Management</h3>
            <p>Manage user roles and permissions with fine-grained access control.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
