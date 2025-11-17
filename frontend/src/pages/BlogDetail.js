import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogAPI } from '../services/api';

const BlogDetail = () => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      const response = await blogAPI.getBlogById(id);
      setBlog(response.data);
    } catch (error) {
      console.error('Error fetching blog:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={styles.loading}>Loading...</div>;
  if (!blog) return <div style={styles.error}>Blog not found</div>;

  return (
    <div style={styles.container}>
      <Link to="/blogs" style={styles.backLink}>← Back to Blogs</Link>
      <article style={styles.article}>
        <h1 style={styles.title}>{blog.title}</h1>
        <div style={styles.meta}>
          <span>By {blog.author_name}</span>
          <span>•</span>
          <span>{blog.category_name || 'Uncategorized'}</span>
          <span>•</span>
          <span>{new Date(blog.created_at).toLocaleDateString()}</span>
        </div>
        <div style={styles.content}>
          {blog.content.split('\n').map((paragraph, index) => (
            <p key={index} style={styles.paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
};

const styles = {
  container: { maxWidth: '800px', margin: '0 auto', padding: '2rem' },
  backLink: { color: '#007bff', textDecoration: 'none', marginBottom: '2rem', display: 'inline-block' },
  article: { background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  title: { fontSize: '2.5rem', marginBottom: '1rem', color: '#333' },
  meta: { color: '#666', marginBottom: '2rem', display: 'flex', gap: '0.5rem' },
  content: { lineHeight: '1.8', color: '#333' },
  paragraph: { marginBottom: '1rem' },
  loading: { textAlign: 'center', padding: '2rem' },
  error: { textAlign: 'center', padding: '2rem', color: 'red' }
};

export default BlogDetail;