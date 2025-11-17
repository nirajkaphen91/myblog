const { pool } = require('../config/database');

const getAllBlogs = async (req, res) => {
  try {
    const [blogs] = await pool.execute(`
      SELECT b.*, u.name as author_name, c.name as category_name 
      FROM blogs b 
      LEFT JOIN users u ON b.author_id = u.id 
      LEFT JOIN categories c ON b.category_id = c.id 
      ORDER BY b.created_at DESC
    `);
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMyBlogs = async (req, res) => {
  try {
    const [blogs] = await pool.execute(`
      SELECT b.*, c.name as category_name 
      FROM blogs b 
      LEFT JOIN categories c ON b.category_id = c.id 
      WHERE b.author_id = ? 
      ORDER BY b.created_at DESC
    `, [req.user.id]);
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getBlogById = async (req, res) => {
  try {
    const [blogs] = await pool.execute(`
      SELECT b.*, u.name as author_name, c.name as category_name 
      FROM blogs b 
      LEFT JOIN users u ON b.author_id = u.id 
      LEFT JOIN categories c ON b.category_id = c.id 
      WHERE b.id = ?
    `, [req.params.id]);
    
    if (blogs.length === 0) {
      return res.status(404).json({ message: 'Blog not found' });
    }
    
    res.json(blogs[0]);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createBlog = async (req, res) => {
  try {
    const { title, content, category_id } = req.body;
    
    const [result] = await pool.execute(
      'INSERT INTO blogs (title, content, author_id, category_id) VALUES (?, ?, ?, ?)',
      [title, content, req.user.id, category_id || null]
    );

    res.status(201).json({
      message: 'Blog created successfully',
      blog: { id: result.insertId, title, content, category_id }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateBlog = async (req, res) => {
  try {
    const { title, content, category_id } = req.body;
    
    // Check if blog exists and user owns it
    const [blogs] = await pool.execute('SELECT * FROM blogs WHERE id = ? AND author_id = ?', [req.params.id, req.user.id]);
    if (blogs.length === 0) {
      return res.status(404).json({ message: 'Blog not found or unauthorized' });
    }

    await pool.execute(
      'UPDATE blogs SET title = ?, content = ?, category_id = ? WHERE id = ?',
      [title, content, category_id || null, req.params.id]
    );

    res.json({ message: 'Blog updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteBlog = async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM blogs WHERE id = ? AND author_id = ?', [req.params.id, req.user.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Blog not found or unauthorized' });
    }

    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getAllBlogs, getMyBlogs, getBlogById, createBlog, updateBlog, deleteBlog };