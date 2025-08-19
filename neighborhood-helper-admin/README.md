# Neighborhood Helper - Admin Web App

A comprehensive admin dashboard for managing the Neighborhood Helper community platform.

## Overview

This application provides administrative tools for managing users, requests, offers, and overall platform health for the Neighborhood Helper community platform.

## Architecture

- **Frontend**: Next.js 14 with React 18
- **Backend**: Node.js with Express
- **Database**: PostgreSQL
- **Authentication**: JWT with role-based access control
- **Styling**: Tailwind CSS

## User Roles

- **Super Admin**: Full system access
- **Moderator**: Reviews reports, manages flagged content  
- **Support Staff**: Handles tickets and inquiries

## Features

- **Dashboard**: Community activity statistics and metrics
- **User Management**: Search, filter, suspend/ban users, role assignment
- **Content Management**: View, approve, remove posts and handle reports
- **Content Moderation**: Review flagged content with escalation workflows
- **Reports & Analytics**: Usage trends and service demand analysis
- **Communication**: Send announcements and manage notifications
- **Support Tools**: Ticketing system and FAQ management

## Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   # Frontend
   cd frontend
   npm install
   
   # Backend  
   cd ../backend
   npm install
   ```

3. Set up environment variables (see `.env.example` files)
4. Run database migrations
5. Start the applications:
   ```bash
   # Backend (from backend directory)
   npm run dev
   
   # Frontend (from frontend directory)  
   npm run dev
   ```

## Development

- Frontend runs on: http://localhost:3000
- Backend API runs on: http://localhost:5000

## Project Structure

```
neighborhood-helper-admin/
├── frontend/          # Next.js admin dashboard
├── backend/           # Express API server
├── docs/             # Additional documentation
└── README.md         # This file
```

## Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## License

MIT License
