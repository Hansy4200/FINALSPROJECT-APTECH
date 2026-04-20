import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import type { User, UserRole } from '../types';
import '../styles/Management.css';

export const AdminDashboard = () => {
  const context = useContext(AppContext);
  if (!context) return <div>Loading...</div>;

  const { users, currentUser, setCurrentUser, addUser, updateUser, deleteUser } = context;
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<User>>({
    role: 'staff',
  });

  const isAdmin = currentUser?.role === 'admin';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) {
      alert('You do not have permission to perform this action');
      return;
    }

    if (editingId) {
      updateUser(editingId, formData);
      setEditingId(null);
    } else {
      const newUser: User = {
        id: Date.now().toString(),
        name: formData.name || '',
        email: formData.email || '',
        role: (formData.role as UserRole) || 'staff',
        department: formData.department,
        createdAt: new Date(),
      };
      addUser(newUser);
    }
    setFormData({ role: 'staff' });
    setShowForm(false);
  };

  const handleEdit = (user: User) => {
    if (!isAdmin) {
      alert('You do not have permission to edit users');
      return;
    }
    setEditingId(user.id);
    setFormData(user);
    setShowForm(true);
  };

  const handleDelete = (userId: string) => {
    if (!isAdmin) {
      alert('You do not have permission to delete users');
      return;
    }
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteUser(userId);
    }
  };

  const handleSetCurrentUser = (user: User) => {
    setCurrentUser(user);
    alert(`Switched to user: ${user.name} (${user.role})`);
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return 'danger';
      case 'manager':
        return 'warning';
      case 'staff':
        return 'info';
      case 'viewer':
        return 'secondary';
      default:
        return 'light';
    }
  };

  return (
    <div className="management-container">
      <h1>Admin Dashboard</h1>
      <div className="dashboard-header">
        <div className="current-user">
          <h3>Current User</h3>
          {currentUser ? (
            <div className="user-info">
              <p>
                <strong>Name:</strong> {currentUser.name}
              </p>
              <p>
                <strong>Role:</strong>{' '}
                <span className={`badge badge-${getRoleColor(currentUser.role)}`}>
                  {currentUser.role}
                </span>
              </p>
              <p>
                <strong>Email:</strong> {currentUser.email}
              </p>
            </div>
          ) : (
            <p>No user selected</p>
          )}
        </div>
      </div>

      {isAdmin && (
        <>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : 'Add User'}
          </button>

          {showForm && (
            <form className="management-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select
                  value={formData.role || 'staff'}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })}
                >
                  <option value="admin">Admin</option>
                  <option value="manager">Manager</option>
                  <option value="staff">Staff</option>
                  <option value="viewer">Viewer</option>
                </select>
              </div>
              <div className="form-group">
                <label>Department (Optional)</label>
                <input
                  type="text"
                  value={formData.department || ''}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn-success">
                {editingId ? 'Update' : 'Create'}
              </button>
            </form>
          )}
        </>
      )}

      <h2>User Management</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Department</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className={currentUser?.id === user.id ? 'active-row' : ''}>
                <td>{user.id.substring(0, 8)}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`badge badge-${getRoleColor(user.role)}`}>
                    {user.role}
                  </span>
                </td>
                <td>{user.department || '-'}</td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  <button className="btn btn-sm btn-primary" onClick={() => handleSetCurrentUser(user)}>
                    Switch
                  </button>
                  {isAdmin && (
                    <>
                      <button className="btn btn-sm btn-info" onClick={() => handleEdit(user)}>
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(user.id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="role-info">
        <h3>Role Permissions</h3>
        <table className="permissions-table">
          <thead>
            <tr>
              <th>Role</th>
              <th>Permissions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <span className="badge badge-danger">Admin</span>
              </td>
              <td>Full system access - manage users, departments, issues, work orders, and view reports</td>
            </tr>
            <tr>
              <td>
                <span className="badge badge-warning">Manager</span>
              </td>
              <td>Create/update work orders, assign issues to staff, view department assignments</td>
            </tr>
            <tr>
              <td>
                <span className="badge badge-info">Staff</span>
              </td>
              <td>View assigned work orders, update progress notes, submit reports</td>
            </tr>
            <tr>
              <td>
                <span className="badge badge-secondary">Viewer</span>
              </td>
              <td>Read-only access to view issues, assignments, and reports</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
