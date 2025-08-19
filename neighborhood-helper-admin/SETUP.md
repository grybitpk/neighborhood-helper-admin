# Neighborhood Helper Admin - Setup Guide

This guide will walk you through setting up the Neighborhood Helper admin web application on your local development environment.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js 18+** - [Download from nodejs.org](https://nodejs.org/)
- **PostgreSQL 14+** - [Download from postgresql.org](https://www.postgresql.org/download/)
- **Git** - [Download from git-scm.com](https://git-scm.com/)

## Installation Steps

### 1. Node.js Installation

1. Go to [nodejs.org](https://nodejs.org/) and download the latest LTS version
2. Run the installer and follow the setup wizard
3. Verify installation by opening command prompt and running:
   ```bash
   node --version
   npm --version
   ```

### 2. PostgreSQL Installation

1. Go to [postgresql.org](https://www.postgresql.org/download/) and download PostgreSQL
2. Run the installer and follow the setup wizard
3. Remember the password you set for the `postgres` user
4. Verify installation by opening command prompt and running:
   ```bash
   psql --version
   ```

### 3. Database Setup

1. Open PostgreSQL command line or pgAdmin
2. Create a new database:
   ```sql
   CREATE DATABASE neighborhood_helper_admin;
   ```
3. Create a user (optional, you can use postgres user):
   ```sql
   CREATE USER admin_user WITH PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE neighborhood_helper_admin TO admin_user;
   ```

### 4. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd neighborhood-helper-admin/backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment file:
   ```bash
   copy .env.example .env
   ```

4. Edit the `.env` file with your database credentials:
   ```env
   # Database Configuration
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=neighborhood_helper_admin
   DB_USER=postgres
   DB_PASSWORD=your_postgres_password

   # JWT Secret (generate a secure random string)
   JWT_SECRET=your_super_secure_jwt_secret_key_here
   ```

5. Run database migrations:
   ```bash
   npm run migrate
   ```

6. Start the backend server:
   ```bash
   npm run dev
   ```

   The backend should now be running on http://localhost:5000

### 5. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd neighborhood-helper-admin/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment file:
   ```bash
   copy .env.example .env.local
   ```

4. Edit the `.env.local` file if needed (defaults should work):
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

5. Start the frontend development server:
   ```bash
   npm run dev
   ```

   The frontend should now be running on http://localhost:3000

## Creating Your First Admin User

Since this is an admin application, you need to create an admin user directly in the database:

1. Connect to your PostgreSQL database
2. Run the following SQL to create a super admin user:
   ```sql
   INSERT INTO users (email, password_hash, first_name, last_name, role, is_verified) 
   VALUES (
     'admin@example.com',
     '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewGdD/5/gKrr8bh2', -- password: 'admin123'
     'Super',
     'Admin',
     'super_admin',
     true
   );
   ```

   **Note:** The password hash above corresponds to 'admin123'. Change this immediately after first login!

## Accessing the Application

1. Open your web browser and go to http://localhost:3000
2. You should see the admin login page
3. Login with:
   - Email: admin@example.com
   - Password: admin123

## Project Structure

```
neighborhood-helper-admin/
├── frontend/                 # Next.js React application
│   ├── src/
│   │   ├── app/             # Next.js 13+ App Router pages
│   │   ├── components/      # Reusable React components
│   │   ├── lib/            # Utilities and API client
│   │   ├── types/          # TypeScript type definitions
│   │   └── hooks/          # Custom React hooks
│   ├── public/             # Static assets
│   └── package.json        # Frontend dependencies
├── backend/                  # Express.js API server
│   ├── src/
│   │   ├── controllers/    # Request handlers
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Express middleware
│   │   ├── database/       # Database connection and migrations
│   │   ├── utils/          # Utility functions
│   │   └── services/       # Business logic services
│   └── package.json        # Backend dependencies
├── README.md               # Project overview
├── SETUP.md               # This setup guide
└── .gitignore             # Git ignore patterns
```

## Available Scripts

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run migrate` - Run database migrations
- `npm run seed` - Seed database with sample data (if available)

### Frontend
- `npm run dev` - Start Next.js development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Features Implemented

### ✅ Core Infrastructure
- Express.js backend with PostgreSQL
- Next.js frontend with TypeScript
- JWT authentication and authorization
- Role-based access control
- Database migrations
- API client with authentication

### ✅ Admin Dashboard
- Dashboard with statistics cards
- Activity feed (placeholder)
- System health monitoring
- Clean responsive UI

### ✅ User Management
- User listing with search and filtering
- User suspension/unsuspension
- Pagination
- Role-based access

### 🚧 In Progress / Planned
- Content management (requests/offers)
- Content moderation tools
- Reports and analytics
- Notification system
- Support ticketing system
- Advanced charting with Chart.js

## Troubleshooting

### Common Issues

1. **Database connection errors**
   - Ensure PostgreSQL is running
   - Check your database credentials in `.env`
   - Verify the database exists

2. **Port conflicts**
   - Backend default: 5000
   - Frontend default: 3000
   - Change ports in package.json scripts if needed

3. **Module not found errors**
   - Run `npm install` in both frontend and backend directories
   - Delete `node_modules` and run `npm install` again if issues persist

4. **JWT token errors**
   - Ensure you have a strong JWT_SECRET in your backend `.env`
   - Clear browser cookies and try logging in again

### Getting Help

If you encounter issues:

1. Check the console logs in both frontend and backend
2. Verify all environment variables are set correctly
3. Ensure all prerequisites are properly installed
4. Check that all services are running on the correct ports

## Security Notes

- Change the default admin password immediately after first login
- Use a strong, randomly generated JWT_SECRET in production
- Set up proper SSL/HTTPS in production
- Regularly update dependencies
- Implement proper logging and monitoring

## Development Workflow

1. Make changes to your code
2. Test locally using the development servers
3. Create feature branches for new functionality
4. Test thoroughly before merging
5. Use environment variables for configuration
6. Follow the existing code structure and conventions

## Next Steps

After getting the application running, you may want to:

1. Implement the remaining placeholder pages
2. Add real charting functionality with Chart.js
3. Enhance the user interface
4. Add comprehensive error handling
5. Implement email notifications
6. Set up automated testing
7. Prepare for production deployment

Enjoy building with the Neighborhood Helper Admin application!
