import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { blogAPI, categoryAPI } from '../services/api';

const BlogForm = () => {
  const [formData, setFormData] = useState({ title: '', content: '', category_id: '' });
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  useEffect(() => {
    fetchCategories();
    if (isEdit) {
      fetchBlog();
    }
  }, [id]);

  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getAllCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchBlog = async () => {
    try {
      const response = await blogAPI.getBlogById(id);
      setFormData({
        title: response.data.title,
        content: response.data.content,
        category_id: response.data.category_id || ''
      });
    } catch (error) {
      console.error('Error fetching blog:', error);
      navigate('/my-blogs');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEdit) {
        await blogAPI.updateBlog(id, formData);
      } else {
        await blogAPI.createBlog(formData);
      }
      navigate('/my-blogs');
    } catch (error) {
      setError(error.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2>{isEdit ? 'Edit Blog' : 'Create New Blog'}</h2>
        {error && <div style={styles.error}>{error}</div>}
        
        <input
          type="text"
          placeholder="Blog Title"
          value={formData.title}
          onChange={(e) => setFormData({...formData, title: e.target.value})}
          style={styles.input}
          required
        />
        
        <select
          value={formData.category_id}
          onChange={(e) => setFormData({...formData, category_id: e.target.value})}
          style={styles.select}
        >
          <option value="">Select Category (Optional)</option>
          {categories.map(category => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
        
        <textarea
          placeholder="Blog Content"
          value={formData.content}
          onChange={(e) => setFormData({...formData, content: e.target.value})}
          style={styles.textarea}
          rows="10"
          required
        />
        
        <div style={styles.buttons}>
          <button type="submit" disabled={loading} style={styles.submitBtn}>
            {loading ? 'Saving...' : (isEdit ? 'Update Blog' : 'Create Blog')}
          </button>
          <button type="button" onClick={() => navigate('/my-blogs')} style={styles.cancelBtn}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

const styles = {
  container: { maxWidth: '800px', margin: '0 auto', padding: '2rem' },
  form: { background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  input: { width: '100%', padding: '0.75rem', margin: '0.5rem 0', border: '1px solid #ddd', borderRadius: '4px' },
  select: { width: '100%', padding: '0.75rem', margin: '0.5rem 0', border: '1px solid #ddd', borderRadius: '4px' },
  textarea: { width: '100%', padding: '0.75rem', margin: '0.5rem 0', border: '1px solid #ddd', borderRadius: '4px', resize: 'vertical' },
  buttons: { display: 'flex', gap: '1rem', marginTop: '1rem' },
  submitBtn: { background: '#007bff', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '4px', cursor: 'pointer' },
  cancelBtn: { background: '#6c757d', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '4px', cursor: 'pointer' },
  error: { color: 'red', marginBottom: '1rem' }
};

export default BlogForm;