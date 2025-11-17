import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogAPI } from '../services/api';

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await blogAPI.getAllBlogs();
      setBlogs(response.data);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      <h1>All Blogs</h1>
      <div style={styles.blogGrid}>
        {blogs.map(blog => (
          <div key={blog.id} style={styles.blogCard}>
            <h3>{blog.title}</h3>
            <p style={styles.meta}>
              By {blog.author_name} | {blog.category_name || 'Uncategorized'}
            </p>
            <p style={styles.content}>
              {blog.content.substring(0, 150)}...
            </p>
            <Link to={`/blog/${blog.id}`} style={styles.readMore}>
              Read More
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: '1200px', margin: '0 auto', padding: '2rem' },
  loading: { textAlign: 'center', padding: '2rem' },
  blogGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '2rem' },
  blogCard: { background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  meta: { color: '#666', fontSize: '0.9rem', margin: '0.5rem 0' },
  content: { color: '#333', lineHeight: '1.6' },
  readMore: { color: '#007bff', textDecoration: 'none', fontWeight: 'bold' }
};

export default BlogList;