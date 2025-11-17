import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogAPI } from '../services/api';

const MyBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyBlogs();
  }, []);

  const fetchMyBlogs = async () => {
    try {
      const response = await blogAPI.getMyBlogs();
      setBlogs(response.data);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        await blogAPI.deleteBlog(id);
        setBlogs(blogs.filter(blog => blog.id !== id));
      } catch (error) {
        console.error('Error deleting blog:', error);
      }
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>My Blogs</h1>
        <Link to="/create-blog" style={styles.createBtn}>Create New Blog</Link>
      </div>
      <div style={styles.blogGrid}>
        {blogs.map(blog => (
          <div key={blog.id} style={styles.blogCard}>
            <h3>{blog.title}</h3>
            <p style={styles.meta}>
              {blog.category_name || 'Uncategorized'} | {new Date(blog.created_at).toLocaleDateString()}
            </p>
            <p style={styles.content}>
              {blog.content.substring(0, 150)}...
            </p>
            <div style={styles.actions}>
              <Link to={`/blog/${blog.id}`} style={styles.viewBtn}>View</Link>
              <Link to={`/edit-blog/${blog.id}`} style={styles.editBtn}>Edit</Link>
              <button onClick={() => handleDelete(blog.id)} style={styles.deleteBtn}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: '1200px', margin: '0 auto', padding: '2rem' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' },
  createBtn: { background: '#28a745', color: 'white', padding: '0.75rem 1.5rem', textDecoration: 'none', borderRadius: '4px' },
  loading: { textAlign: 'center', padding: '2rem' },
  blogGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' },
  blogCard: { background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  meta: { color: '#666', fontSize: '0.9rem', margin: '0.5rem 0' },
  content: { color: '#333', lineHeight: '1.6', marginBottom: '1rem' },
  actions: { display: 'flex', gap: '0.5rem' },
  viewBtn: { background: '#007bff', color: 'white', padding: '0.5rem 1rem', textDecoration: 'none', borderRadius: '4px', fontSize: '0.9rem' },
  editBtn: { background: '#ffc107', color: 'black', padding: '0.5rem 1rem', textDecoration: 'none', borderRadius: '4px', fontSize: '0.9rem' },
  deleteBtn: { background: '#dc3545', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem' }
};

export default MyBlogs;