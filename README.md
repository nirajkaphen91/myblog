# Blog Management System

A full-stack blog management system built with React, Node.js, Express.js, and MySQL.

## Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication
- Protected routes

### 📝 Blog Management
- Create, edit, delete blogs
- View all blogs or only own blogs
- Assign blogs to categories
- Rich blog content support

### 🗂️ Category Management
- Add, update, delete categories
- Link categories to blogs
- Optional category descriptions

## Technology Stack

**Frontend:**
- React 18
- React Router DOM
- Axios for API calls
- Context API for state management

**Backend:**
- Node.js
- Express.js
- MySQL with mysql2
- JWT for authentication
- bcryptjs for password hashing

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

### Database Setup
1. Create a MySQL database named `blog_db`
2. Update database credentials in `backend/.env`

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Blogs
- `GET /api/blogs` - Get all blogs
- `GET /api/blogs/my-blogs` - Get user's blogs
- `GET /api/blogs/:id` - Get blog by ID
- `POST /api/blogs` - Create blog
- `PUT /api/blogs/:id` - Update blog
- `DELETE /api/blogs/:id` - Delete blog

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

## Project Structure

```
blog-management-system/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── blogController.js
│   │   └── categoryController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── blogs.js
│   │   └── categories.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── BlogList.js
    │   │   ├── MyBlogs.js
    │   │   ├── BlogForm.js
    │   │   ├── BlogDetail.js
    │   │   └── Categories.js
    │   ├── services/
    │   │   └── api.js
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Environment Variables

Create a `.env` file in the backend directory:

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=blog_db
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
```

## Usage

1. Start the backend server (runs on port 5000)
2. Start the frontend development server (runs on port 3000)
3. Register a new account or login
4. Create and manage your blogs
5. Organize blogs with categories

## Features Overview

- **Public Blog Viewing**: Anyone can view all published blogs
- **User Authentication**: Secure registration and login system
- **Personal Blog Management**: Users can create, edit, and delete their own blogs
- **Category System**: Organize blogs with categories
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Updates**: Changes reflect immediately in the UI

## Future Enhancements

- Rich text editor for blog content
- Image upload support
- Blog search and filtering
- User profiles
- Comments system
- Blog likes/reactions
- Email notifications
- Admin dashboard