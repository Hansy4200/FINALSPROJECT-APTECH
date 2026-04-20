import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import type { Issue } from '../types';
import '../styles/Management.css';

export const IssueAssignment = () => {
  const context = useContext(AppContext);
  if (!context) return <div>Loading...</div>;

  const { issues, workOrders, addIssue, updateIssue, deleteIssue } = context;
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Issue>>({
    status: 'open',
    priority: 'medium',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateIssue(editingId, formData);
      setEditingId(null);
    } else {
      const newIssue: Issue = {
        id: Date.now().toString(),
        title: formData.title || '',
        description: formData.description || '',
        status: formData.status as any || 'open',
        priority: formData.priority as any || 'medium',
        reportedBy: formData.reportedBy || '',
        reportedDate: new Date(),
        department: formData.department,
      };
      addIssue(newIssue);
    }
    setFormData({ status: 'open', priority: 'medium' });
    setShowForm(false);
  };

  const handleEdit = (issue: Issue) => {
    setEditingId(issue.id);
    setFormData(issue);
    setShowForm(true);
  };

  const getAssignmentStats = (issueId: string) => {
    const assignments = workOrders.filter((wo) => wo.issueId === issueId);
    return assignments.length > 0
      ? `${assignments.length} assignment(s)`
      : 'Unassigned';
  };

  return (
    <div className="management-container">
      <h1>Issue Assignment & Work Order Management</h1>
      
      <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Report New Issue'}
      </button>

      {showForm && (
        <form className="management-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Issue Title</label>
            <input
              type="text"
              value={formData.title || ''}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Reported By</label>
            <input
              type="text"
              value={formData.reportedBy || ''}
              onChange={(e) => setFormData({ ...formData, reportedBy: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Priority</label>
            <select
              value={formData.priority || 'medium'}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select
              value={formData.status || 'open'}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
            >
              <option value="open">Open</option>
              <option value="assigned">Assigned</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          <button type="submit" className="btn btn-success">
            {editingId ? 'Update' : 'Report Issue'}
          </button>
        </form>
      )}

      <h2>Active Issues</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Reported By</th>
              <th>Reported Date</th>
              <th>Assignments</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {issues.map((issue) => (
              <tr key={issue.id}>
                <td>{issue.id.substring(0, 8)}</td>
                <td>{issue.title}</td>
                <td>
                  <span className={`badge badge-${issue.priority}`}>{issue.priority}</span>
                </td>
                <td>
                  <span className={`badge badge-${issue.status}`}>{issue.status}</span>
                </td>
                <td>{issue.reportedBy}</td>
                <td>{new Date(issue.reportedDate).toLocaleDateString()}</td>
                <td>{getAssignmentStats(issue.id)}</td>
                <td>
                  <button className="btn btn-sm btn-info" onClick={() => handleEdit(issue)}>
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteIssue(issue.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {issues.length === 0 && (
        <p className="no-data">No issues reported yet.</p>
      )}
    </div>
  );
};
