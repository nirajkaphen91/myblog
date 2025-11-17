import React, { useState, useEffect } from 'react';
import { categoryAPI } from '../services/api';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getAllCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await categoryAPI.updateCategory(editingId, formData);
        setEditingId(null);
      } else {
        await categoryAPI.createCategory(formData);
      }
      setFormData({ name: '', description: '' });
      fetchCategories();
      setError('');
    } catch (error) {
      setError(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (category) => {
    setFormData({ name: category.name, description: category.description || '' });
    setEditingId(category.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await categoryAPI.deleteCategory(id);
        fetchCategories();
      } catch (error) {
        console.error('Error deleting category:', error);
      }
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', description: '' });
    setEditingId(null);
    setError('');
  };

  return (
    <div style={styles.container}>
      <h1>Category Management</h1>
      
      <form onSubmit={handleSubmit} style={styles.form}>
        <h3>{editingId ? 'Edit Category' : 'Add New Category'}</h3>
        {error && <div style={styles.error}>{error}</div>}
        
        <input
          type="text"
          placeholder="Category Name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          style={styles.input}
          required
        />
        
        <textarea
          placeholder="Description (Optional)"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          style={styles.textarea}
          rows="3"
        />
        
        <div style={styles.buttons}>
          <button type="submit" style={styles.submitBtn}>
            {editingId ? 'Update' : 'Create'} Category
          </button>
          {editingId && (
            <button type="button" onClick={handleCancel} style={styles.cancelBtn}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div style={styles.categoryList}>
        <h3>Existing Categories</h3>
        {categories.map(category => (
          <div key={category.id} style={styles.categoryCard}>
            <div>
              <h4>{category.name}</h4>
              {category.description && <p style={styles.description}>{category.description}</p>}
            </div>
            <div style={styles.actions}>
              <button onClick={() => handleEdit(category)} style={styles.editBtn}>Edit</button>
              <button onClick={() => handleDelete(category.id)} style={styles.deleteBtn}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: '800px', margin: '0 auto', padding: '2rem' },
  form: { background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginBottom: '2rem' },
  input: { width: '100%', padding: '0.75rem', margin: '0.5rem 0', border: '1px solid #ddd', borderRadius: '4px' },
  textarea: { width: '100%', padding: '0.75rem', margin: '0.5rem 0', border: '1px solid #ddd', borderRadius: '4px', resize: 'vertical' },
  buttons: { display: 'flex', gap: '1rem' },
  submitBtn: { background: '#007bff', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '4px', cursor: 'pointer' },
  cancelBtn: { background: '#6c757d', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '4px', cursor: 'pointer' },
  categoryList: { background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  categoryCard: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid #eee', borderRadius: '4px', marginBottom: '1rem' },
  description: { color: '#666', margin: '0.5rem 0 0 0' },
  actions: { display: 'flex', gap: '0.5rem' },
  editBtn: { background: '#ffc107', color: 'black', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' },
  deleteBtn: { background: '#dc3545', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' },
  error: { color: 'red', marginBottom: '1rem' }
};

export default Categories;