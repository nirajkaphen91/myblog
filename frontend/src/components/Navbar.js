import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>Blog System</Link>
        <div style={styles.links}>
          {isAuthenticated ? (
            <>
              <Link to="/blogs" style={styles.link}>All Blogs</Link>
              <Link to="/my-blogs" style={styles.link}>My Blogs</Link>
              <Link to="/create-blog" style={styles.link}>Create Blog</Link>
              <Link to="/categories" style={styles.link}>Categories</Link>
              <span style={styles.user}>Welcome, {user?.name}</span>
              <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>Login</Link>
              <Link to="/register" style={styles.link}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: { background: '#333', color: 'white', padding: '1rem 0' },
  container: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1rem' },
  logo: { fontSize: '1.5rem', fontWeight: 'bold', color: 'white', textDecoration: 'none' },
  links: { display: 'flex', alignItems: 'center', gap: '1rem' },
  link: { color: 'white', textDecoration: 'none', padding: '0.5rem' },
  user: { color: '#ccc' },
  logoutBtn: { background: '#dc3545', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }
};

export default Navbar;