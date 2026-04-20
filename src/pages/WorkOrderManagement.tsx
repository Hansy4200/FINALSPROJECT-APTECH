import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import type { WorkOrder } from '../types';
import '../styles/Management.css';

export const WorkOrderManagement = () => {
  const context = useContext(AppContext);
  if (!context) return <div>Loading...</div>;

  const { workOrders, issues, departments, users, addWorkOrder, updateWorkOrder, deleteWorkOrder } = context;
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<WorkOrder>>({
    priority: 'medium',
    status: 'pending',
    progressNotes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateWorkOrder(editingId, { ...formData, updatedAt: new Date() });
      setEditingId(null);
    } else {
      const newWorkOrder: WorkOrder = {
        id: Date.now().toString(),
        issueId: formData.issueId || '',
        assignedTo: formData.assignedTo || '',
        assignedBy: formData.assignedBy || '',
        department: formData.department || '',
        status: formData.status as any || 'pending',
        priority: formData.priority as any || 'medium',
        progressNotes: formData.progressNotes || '',
        estimatedCompletionDate: formData.estimatedCompletionDate || new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      addWorkOrder(newWorkOrder);
    }
    setFormData({ priority: 'medium', status: 'pending', progressNotes: '' });
    setShowForm(false);
  };

  const handleEdit = (workOrder: WorkOrder) => {
    setEditingId(workOrder.id);
    setFormData(workOrder);
    setShowForm(true);
  };

  return (
    <div className="management-container">
      <h1>Work Order Management</h1>
      
      <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Create Work Order'}
      </button>

      {showForm && (
        <form className="management-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Issue</label>
            <select
              value={formData.issueId || ''}
              onChange={(e) => setFormData({ ...formData, issueId: e.target.value })}
              required
            >
              <option value="">Select an issue</option>
              {issues.map((issue) => (
                <option key={issue.id} value={issue.id}>
                  {issue.title}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Assign To</label>
            <select
              value={formData.assignedTo || ''}
              onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
              required
            >
              <option value="">Select personnel</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Department</label>
            <select
              value={formData.department || ''}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              required
            >
              <option value="">Select department</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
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
              value={formData.status || 'pending'}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
            >
              <option value="pending">Pending</option>
              <option value="assigned">Assigned</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div className="form-group">
            <label>Estimated Completion Date</label>
            <input
              type="date"
              value={formData.estimatedCompletionDate instanceof Date ? formData.estimatedCompletionDate.toISOString().split('T')[0] : ''}
              onChange={(e) => setFormData({ ...formData, estimatedCompletionDate: new Date(e.target.value) })}
            />
          </div>
          <div className="form-group">
            <label>Progress Notes</label>
            <textarea
              value={formData.progressNotes || ''}
              onChange={(e) => setFormData({ ...formData, progressNotes: e.target.value })}
            />
          </div>
          <button type="submit" className="btn btn-success">
            {editingId ? 'Update' : 'Create'}
          </button>
        </form>
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Issue</th>
              <th>Assigned To</th>
              <th>Department</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Est. Completion</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {workOrders.map((wo) => {
              const issue = issues.find((i) => i.id === wo.issueId);
              const assignee = users.find((u) => u.id === wo.assignedTo);
              const dept = departments.find((d) => d.id === wo.department);
              return (
                <tr key={wo.id}>
                  <td>{wo.id.substring(0, 8)}</td>
                  <td>{issue?.title || 'Unknown'}</td>
                  <td>{assignee?.name || 'Unassigned'}</td>
                  <td>{dept?.name || 'Unknown'}</td>
                  <td>
                    <span className={`badge badge-${wo.priority}`}>{wo.priority}</span>
                  </td>
                  <td>
                    <span className={`badge badge-${wo.status}`}>{wo.status}</span>
                  </td>
                  <td>{new Date(wo.estimatedCompletionDate).toLocaleDateString()}</td>
                  <td>
                    <button className="btn btn-sm btn-info" onClick={() => handleEdit(wo)}>
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => deleteWorkOrder(wo.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
