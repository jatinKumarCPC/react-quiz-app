import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addDataRow, deleteDataRow, updateDataRow } from '../../redux/actions/dataActions';

const ManageDataTab = () => {
  const dispatch = useDispatch();
  const [rows, setRows] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Editor' }
  ]);
  
  const [newRow, setNewRow] = useState({
    name: '',
    email: '',
    role: 'User'
  });
  
  const [editingRow, setEditingRow] = useState(null);
  
  const handleAddRow = () => {
    if (!newRow.name || !newRow.email) {
      alert('Please fill in all fields');
      return;
    }
    
    const id = rows.length > 0 ? Math.max(...rows.map(r => r.id)) + 1 : 1;
    const rowToAdd = { ...newRow, id };
    
    // Add to Redux store
    dispatch(addDataRow(rowToAdd));
    
    // Add to local state
    setRows([...rows, rowToAdd]);
    setNewRow({ name: '', email: '', role: 'User' });
  };
  
  const handleDeleteRow = (id) => {
    // Delete from Redux store
    dispatch(deleteDataRow(id));
    
    // Delete from local state
    setRows(rows.filter(row => row.id !== id));
  };
  
  const handleEditRow = (row) => {
    setEditingRow({ ...row });
  };
  
  const handleSaveEdit = () => {
    if (!editingRow.name || !editingRow.email) {
      alert('Please fill in all fields');
      return;
    }
    
    // Update in Redux store
    dispatch(updateDataRow(editingRow.id, {
      name: editingRow.name,
      email: editingRow.email,
      role: editingRow.role
    }));
    
    // Update in local state
    setRows(rows.map(row => 
      row.id === editingRow.id ? { ...editingRow } : row
    ));
    setEditingRow(null);
  };
  
  const handleCancelEdit = () => {
    setEditingRow(null);
  };
  
  const handleInputChange = (e, isNew = true) => {
    const { name, value } = e.target;
    if (isNew) {
      setNewRow(prev => ({ ...prev, [name]: value }));
    } else {
      setEditingRow(prev => ({ ...prev, [name]: value }));
    }
  };
  
  return (
    <div>
      <h2>Manage Data</h2>
      <p>Add, edit, or remove table rows dynamically.</p>
      
      <div className="table-container">
        <div style={{ marginBottom: '2rem' }}>
          <h3>Add New Row</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
            <div>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={newRow.name}
                onChange={handleInputChange}
                className="form-control"
                placeholder="Enter name"
              />
            </div>
            <div>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={newRow.email}
                onChange={handleInputChange}
                className="form-control"
                placeholder="Enter email"
              />
            </div>
            <div>
              <label htmlFor="role">Role</label>
              <select
                id="role"
                name="role"
                value={newRow.role}
                onChange={handleInputChange}
                className="form-control"
              >
                <option value="User">User</option>
                <option value="Admin">Admin</option>
                <option value="Editor">Editor</option>
                <option value="Viewer">Viewer</option>
              </select>
            </div>
            <div>
              <button onClick={handleAddRow} className="btn btn-success">
                <i className="fas fa-plus"></i> Add Row
              </button>
            </div>
          </div>
        </div>
        
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.id}>
                {editingRow && editingRow.id === row.id ? (
                  <>
                    <td>{row.id}</td>
                    <td>
                      <input
                        type="text"
                        name="name"
                        value={editingRow.name}
                        onChange={(e) => handleInputChange(e, false)}
                        className="form-control"
                      />
                    </td>
                    <td>
                      <input
                        type="email"
                        name="email"
                        value={editingRow.email}
                        onChange={(e) => handleInputChange(e, false)}
                        className="form-control"
                      />
                    </td>
                    <td>
                      <select
                        name="role"
                        value={editingRow.role}
                        onChange={(e) => handleInputChange(e, false)}
                        className="form-control"
                      >
                        <option value="User">User</option>
                        <option value="Admin">Admin</option>
                        <option value="Editor">Editor</option>
                        <option value="Viewer">Viewer</option>
                      </select>
                    </td>
                    <td>
                      <button onClick={handleSaveEdit} className="btn btn-sm btn-success" style={{ marginRight: '0.5rem' }}>
                        <i className="fas fa-save"></i> Save
                      </button>
                      <button onClick={handleCancelEdit} className="btn btn-sm btn-secondary">
                        <i className="fas fa-times"></i> Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{row.id}</td>
                    <td>{row.name}</td>
                    <td>{row.email}</td>
                    <td>{row.role}</td>
                    <td>
                      <button 
                        onClick={() => handleEditRow(row)} 
                        className="btn btn-sm btn-primary"
                        style={{ marginRight: '0.5rem' }}
                      >
                        <i className="fas fa-edit"></i> Edit
                      </button>
                      <button 
                        onClick={() => handleDeleteRow(row.id)} 
                        className="btn btn-sm btn-danger"
                      >
                        <i className="fas fa-trash"></i> Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <p>Total Rows: {rows.length}</p>
        </div>
      </div>
    </div>
  );
};

export default ManageDataTab;