import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import type { Department } from '../types';
import '../styles/Management.css';

export const DepartmentManagement = () => {
  const context = useContext(AppContext);
  if (!context) return <div>Loading...</div>;

  const { departments, addDepartment, updateDepartment, deleteDepartment } = context;
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Department>>({
    name: '',
    description: '',
    manager: '',
    contactEmail: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateDepartment(editingId, formData);
      setEditingId(null);
    } else {
      const newDept: Department = {
        id: Date.now().toString(),
        name: formData.name || '',
        description: formData.description || '',
        manager: formData.manager || '',
        contactEmail: formData.contactEmail || '',
        createdAt: new Date(),
      };
      addDepartment(newDept);
    }
    setFormData({ name: '', description: '', manager: '', contactEmail: '' });
    setShowForm(false);
  };

  const handleEdit = (dept: Department) => {
    setEditingId(dept.id);
    setFormData(dept);
    setShowForm(true);
  };

  return (
    <div className="management-container">
      <h1>Department Management</h1>
      
      <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Add Department'}
      </button>

      {showForm && (
        <form className="management-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Department Name</label>
            <input
              type="text"
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Manager</label>
            <input
              type="text"
              value={formData.manager || ''}
              onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Contact Email</label>
            <input
              type="email"
              value={formData.contactEmail || ''}
              onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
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
              <th>Name</th>
              <th>Manager</th>
              <th>Contact Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept) => (
              <tr key={dept.id}>
                <td>{dept.id}</td>
                <td>{dept.name}</td>
                <td>{dept.manager}</td>
                <td>{dept.contactEmail}</td>
                <td>
                  <button className="btn btn-sm btn-info" onClick={() => handleEdit(dept)}>
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteDepartment(dept.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
