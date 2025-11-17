const express = require('express');
const { body } = require('express-validator');
const auth = require('../middleware/auth');
const { getAllBlogs, getMyBlogs, getBlogById, createBlog, updateBlog, deleteBlog } = require('../controllers/blogController');

const router = express.Router();

router.get('/', getAllBlogs);
router.get('/my-blogs', auth, getMyBlogs);
router.get('/:id', getBlogById);

router.post('/', auth, [
  body('title').notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required')
], createBlog);

router.put('/:id', auth, [
  body('title').notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required')
], updateBlog);

router.delete('/:id', auth, deleteBlog);

module.exports = router;